"use client";

import { openChat } from "@/lib/chat-constants";

export default function OpenChatButton({
  prompt,
  className = "btn btn-glass",
  children,
}: {
  prompt?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button type="button" onClick={() => openChat(prompt)} className={className}>
      {children}
    </button>
  );
}
