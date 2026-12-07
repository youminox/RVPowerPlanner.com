import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-36 text-center">
      <p className="eyebrow mx-auto">404</p>
      <h1 className="mt-4 font-display text-4xl font-extrabold text-rvink">Page Not Found</h1>
      <p className="mx-auto mt-3 max-w-md text-[var(--muted)]">
        The RV power guide you requested is unavailable. Return to the autonomy calculator or browse our 10 off-grid categories.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="btn btn-solar">
          Back to Home
        </Link>
        <Link href="/#calculator" className="btn btn-ghost">
          Open Calculator
        </Link>
      </div>
    </div>
  );
}
