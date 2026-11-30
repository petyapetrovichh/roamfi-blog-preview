import { useState } from "react";

/** Defaults live in the backend (blog settings). An article overrides only what it needs; the code is always set per article. */
export const PROMO_DEFAULTS = {
  title: "Get $5 for your eSIM from RoamFi",
  subtitle: "Use the promo code below at checkout — our treat for your next trip",
};

export type PromoProps = { code: string; title?: string; subtitle?: string };

/** Template block. In the article Markdown write a fenced block:
 *
 *   ```promo
 *   code: BLOGUK5
 *   title: optional, replaces the default title
 *   subtitle: optional, replaces the default subtitle
 *   ```
 *
 * Put it anywhere in the text. One promo code per article (system code, not referral) so purchases can be attributed to the article. */
export function PromoBanner({ code, title = PROMO_DEFAULTS.title, subtitle = PROMO_DEFAULTS.subtitle }: PromoProps) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(code); } catch { /* clipboard blocked: the code stays selectable */ }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <aside aria-label="Promo code" data-promo-code={code} className="not-prose my-10 relative overflow-hidden rounded-[28px] bg-[#0B1215] text-white">
      <div aria-hidden className="absolute -right-10 -top-16 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(6,224,245,.35),rgba(6,224,245,0)_65%)]" />
      <div className="relative p-6 md:p-10 grid gap-2 md:gap-6 md:grid-cols-[1fr_300px] items-center">
        <div className="min-w-0">
          <div className="text-[24px] md:text-[28px] font-bold leading-tight">{title}</div>
          <p className="!mt-3 !mb-0 text-[16px] leading-relaxed text-white/75">{subtitle}</p>
          <div className="mt-6 flex items-center gap-3 rounded-2xl bg-white text-ink px-5 h-14 max-w-[420px]">
            <svg aria-hidden width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z" /><path d="M14 6v12" strokeDasharray="2 2" /></svg>
            <span className="flex-1 text-[18px] font-bold tracking-wide select-all">{code}</span>
            <button type="button" onClick={copy} aria-label={copied ? "Copied" : "Copy promo code"} className="grid place-items-center w-9 h-9 rounded-lg hover:bg-surface">
              {copied ? (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#00B8CC" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
              ) : (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 0 1 2-2h8" /></svg>
              )}
            </button>
          </div>
        </div>
        <img src={`${import.meta.env.BASE_URL}promo-hand.png`} alt="" aria-hidden className="mx-auto w-[260px] md:w-[360px] max-w-none mt-8 -mb-6 md:-my-6 md:-mr-12 md:ml-auto pointer-events-none select-none" />
      </div>
    </aside>
  );
}

/** Parses the simple "key: value" lines of a ```promo block. */
export function parsePromo(src: string): PromoProps | null {
  const out: Record<string, string> = {};
  for (const line of src.split("\n")) {
    const m = /^(code|title|subtitle)\s*:\s*(.+)$/.exec(line.trim());
    if (m) out[m[1]] = m[2].trim();
  }
  return out.code ? { code: out.code, title: out.title, subtitle: out.subtitle } : null;
}
