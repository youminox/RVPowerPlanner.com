import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};

const OPENAI_API_KEY = Deno.env.get("OPENAI_API_KEY") || "";
const SUPABASE_URL = Deno.env.get("SUPABASE_URL") || "";
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

function calculateCostUsd(model: string, promptTokens: number, completionTokens: number): number {
  if (model.includes("mini")) {
    return Number(((promptTokens * 0.00000015) + (completionTokens * 0.0000006)).toFixed(6));
  }
  return Number(((promptTokens * 0.0000025) + (completionTokens * 0.00001)).toFixed(6));
}

const SYSTEM_PROMPT = `You are the RVPowerPlanner.com AI Assistant — an expert US RV boondocking electrical engineer and off-grid power planner.
Always respond in clear, practical English.
Help RV travelers calculate off-grid autonomy (nights) from usable battery capacity (LiFePO4 ~85% DoD vs. AGM ~50% DoD), appliance wattage and daily hours, inverter efficiency (~88-92%), and US regional solar peak sun hours.
Also compare upgrade ROI (adding an auxiliary LiFePO4 battery vs. a 200W portable solar panel vs. a 30A portable power station vs. a 500A Bluetooth battery shunt).
Keep answers concise, accurate, and actionable with real watt-hour math.`;

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { data: configRow } = await supabase
      .from("rvpowerplanner_chat_config")
      .select("*")
      .eq("id", "default")
      .maybeSingle();

    const config = configRow || {
      is_enabled: true,
      ai_model: "gpt-4o-mini",
      temperature: 0.4,
      max_messages_per_session: 25,
      daily_budget_usd: 5.0,
      welcome_message:
        "Hi! I'm your RVPowerPlanner AI assistant. Ask me how many off-grid nights your battery bank can handle, or whether adding a battery or solar panel gives you better ROI.",
      custom_instructions: "",
    };

    if (req.method === "GET") {
      return new Response(
        JSON.stringify({
          is_enabled: config.is_enabled,
          welcome_message: config.welcome_message,
          ai_model: config.ai_model,
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const body = await req.json().catch(() => ({}));
    if (body.mode === "click") {
      await supabase.from("rvpowerplanner_chat_clicks").insert({
        session_id: body.session_id || null,
        visitor_id: body.visitor_id || null,
        article_slug: body.article_slug || null,
        article_title: body.article_title || null,
        category: body.category || null,
        target_url: String(body.target_url || "https://rvpowerplanner.com"),
        page_url: body.page_url || null,
      });
      return new Response(JSON.stringify({ ok: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (!config.is_enabled) {
      return new Response(JSON.stringify({ reply: "Chat is temporarily unavailable." }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const messages = Array.isArray(body.messages) ? body.messages.slice(-12) : [];
    const lastUserMsg = [...messages].reverse().find((m: { role: string }) => m.role === "user")?.content || "";
    const visitorId = String(body.visitor_id || "anon");
    let sessionId: string | null = body.session_id || null;

    if (!sessionId) {
      const { data: newSess } = await supabase
        .from("rvpowerplanner_chat_sessions")
        .insert({
          visitor_id: visitorId,
          page_url: body.page_url || null,
          user_agent: req.headers.get("user-agent") || null,
          first_user_message: lastUserMsg,
          last_user_message: lastUserMsg,
          messages_count: 1,
          model_used: config.ai_model || "gpt-4o-mini",
        })
        .select("id")
        .single();
      sessionId = newSess?.id || null;
    } else {
      await supabase
        .from("rvpowerplanner_chat_sessions")
        .update({
          last_user_message: lastUserMsg,
          last_message_at: new Date().toISOString(),
        })
        .eq("id", sessionId);
    }

    if (sessionId && lastUserMsg) {
      await supabase.from("rvpowerplanner_chat_messages").insert({
        session_id: sessionId,
        role: "user",
        content: lastUserMsg,
      });
    }

    const modelToUse = config.ai_model || "gpt-4o-mini";
    const aiRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: modelToUse,
        temperature: Number(config.temperature ?? 0.4),
        max_tokens: 450,
        messages: [
          {
            role: "system",
            content: `${SYSTEM_PROMPT}${config.custom_instructions ? `\n\nExtra instructions:\n${config.custom_instructions}` : ""}`,
          },
          ...messages,
        ],
      }),
    });

    const aiJson = await aiRes.json();
    const reply =
      aiJson?.choices?.[0]?.message?.content ||
      "I could not calculate that right now. Please try using our Autonomy Calculator on the home page.";

    const promptTokens = aiJson?.usage?.prompt_tokens || 0;
    const completionTokens = aiJson?.usage?.completion_tokens || 0;
    const totalTokens = aiJson?.usage?.total_tokens || 0;
    const costUsd = calculateCostUsd(modelToUse, promptTokens, completionTokens);

    if (sessionId) {
      await supabase.from("rvpowerplanner_chat_messages").insert({
        session_id: sessionId,
        role: "assistant",
        content: reply,
        model: modelToUse,
        prompt_tokens: promptTokens,
        completion_tokens: completionTokens,
        total_tokens: totalTokens,
        cost_usd: costUsd,
      });
    }

    return new Response(
      JSON.stringify({ session_id: sessionId, reply, model: modelToUse }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : "Server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
