import { Link } from "@tanstack/react-router";
import type { Author, ArticleSummary, FaqItem } from "../types";
import { BlogCard } from "./BlogCard";
import { Markdown } from "./Markdown";

export function TldrBox({ items }: { items: string[] }) {
  if (!items.length) return null;
  return (
    <aside className="rounded-3xl bg-surface p-6">
      <div className="font-bold text-[15px] mb-2">In short</div>
      <ul className="grid gap-2 text-[16px] leading-relaxed list-disc ml-5">
        {items.map((t) => <li key={t}>{t}</li>)}
      </ul>
    </aside>
  );
}

/** Uses <details>: works without JavaScript and the answers stay in the HTML for crawlers. */
export function Faq({ items }: { items: FaqItem[] }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby="faq" className="mt-12">
      <h2 id="faq" className="text-[28px] font-bold mb-4">Frequently asked questions</h2>
      <div className="grid gap-3">
        {items.map((f) => (
          <details key={f.q} className="group rounded-2xl bg-surface" open>
            <summary className="cursor-pointer list-none px-5 py-4 font-semibold flex justify-between gap-4">
              {f.q}<span className="text-brand-dark group-open:rotate-45 transition-transform text-[22px] leading-none">+</span>
            </summary>
            <div className="px-5 pb-5 text-[16px] leading-relaxed text-[#1b2428]">{f.a}</div>
          </details>
        ))}
      </div>
    </section>
  );
}

export function SourcesBox({ md }: { md?: string }) {
  if (!md) return null;
  return (
    <section className="mt-10 rounded-2xl bg-surface/60 p-5 text-[14px] text-font-secondary">
      <Markdown md={md} />
    </section>
  );
}

/** End of every article, 1 of 2: the author. Avatar + name (same as at the top), then a bio of any length. Both come from the backend. */
export function AuthorBox({ author }: { author: Author }) {
  return (
    <section aria-label="About the author" className="mt-14 rounded-3xl bg-surface p-6 flex gap-4 items-start">
      {author.avatarUrl ? (
        <img src={author.avatarUrl} alt="" className="w-11 h-11 shrink-0 rounded-full object-cover" />
      ) : (
        <span className="grid place-items-center w-11 h-11 shrink-0 rounded-full bg-brand text-ink font-bold text-[17px]">{author.name[0]}</span>
      )}
      <div className="min-w-0">
        <div className="text-[18px] font-semibold">{author.name}</div>
        {author.bio && <p className="mt-1 text-[16px] leading-relaxed text-[#1b2428] whitespace-pre-line">{author.bio}</p>}
      </div>
    </section>
  );
}

/** End of every article, 2 of 2: the app box (same on every article). */
export function AppCta() {
  const points = [
    "Track revenue sharing and referral earnings",
    "Top up, send, receive, and withdraw balance",
    "View your full transaction history",
    "Redeem referral and promo codes",
  ];
  const btn = "inline-flex items-center gap-3 rounded-xl bg-ink text-white px-5 py-3 text-[13px] leading-tight";
  return (
    <aside aria-label="RoamFi app" className="rounded-[28px] bg-surface p-6 md:p-10 flex flex-col md:flex-row md:items-center gap-8 justify-between">
      <div className="min-w-0">
        <h2 className="text-[26px] font-bold">Do more with RoamFi app</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 text-[15px]">
          {points.map((p) => (
            <li key={p} className="flex gap-3 items-start"><span aria-hidden className="mt-2 w-2 h-2 shrink-0 rounded-full bg-brand" />{p}</li>
          ))}
        </ul>
        <div className="mt-6 flex gap-3 flex-wrap">
          <a href="https://www.roamfi.net/download" className={btn}>
            <svg aria-hidden width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.800-1.800-3.400-1.800-1.400-.1-2.800.9-3.500.9s-1.800-.8-3-.8c-1.500 0-3 .9-3.800 2.300-1.6 2.800-.4 7 1.200 9.300.8 1.100 1.700 2.400 2.900 2.300 1.200 0 1.6-.7 3-.7s1.800.7 3 .7 2-1.100 2.800-2.200c.9-1.300 1.200-2.500 1.300-2.6-.1 0-2.500-1-2.500-3.900zM14.100 5.700c.6-.8 1.100-1.900.9-3-.9 0-2.100.6-2.700 1.400-.6.700-1.100 1.800-1 2.900 1 .1 2.100-.5 2.800-1.300z"/></svg>
            <span>Download on<br /><b className="text-[15px]">App Store</b></span>
          </a>
          <a href="https://www.roamfi.net/download" className={btn}>
            <svg aria-hidden width="22" height="22" viewBox="0 0 24 24"><path fill="#06E0F5" d="M3.6 2.300 13.400 12 3.6 21.700c-.3-.2-.4-.6-.4-1V3.300c0-.4.100-.8.400-1z"/><path fill="#34A853" d="M16.700 8.700 13.400 12l3.300 3.300 3.700-2.100c.9-.5.9-1.900 0-2.400z"/><path fill="#F7B500" d="M13.400 12 3.6 2.300c.4-.2.900-.2 1.400.1l11.700 6.300z"/><path fill="#EA4335" d="M13.400 12 3.6 21.700c.5.300 1 .3 1.400.1l11.700-6.500z"/></svg>
            <span>Download on<br /><b className="text-[15px]">Google Play</b></span>
          </a>
        </div>
      </div>
      <div className="shrink-0 self-center md:self-auto text-center">
        <div className="relative w-[172px] h-[172px] rounded-2xl bg-white p-2 mx-auto">
          <img src={`${import.meta.env.BASE_URL}qr-download.svg`} alt="QR code: roamfi.net/download" className="w-full h-full" />
          <span aria-hidden className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 grid place-items-center w-9 h-9 rounded-lg bg-brand text-ink font-extrabold text-[15px] border-2 border-white">R</span>
        </div>
        <div className="mt-2 text-[12px] text-font-secondary">Scan to download</div>
      </div>
    </aside>
  );
}

export function Related({ items }: { items: ArticleSummary[] }) {
  if (!items.length) return null;
  return (
    <section className="mt-16">
      <div className="flex items-end justify-between mb-5">
        <h2 className="text-[28px] font-extrabold">Keep reading</h2>
        <Link to="/blog" className="text-[15px] font-semibold">All posts →</Link>
      </div>
      <div className="grid gap-5 md:grid-cols-3">{items.map((a) => <BlogCard key={a.slug} a={a} />)}</div>
    </section>
  );
}
