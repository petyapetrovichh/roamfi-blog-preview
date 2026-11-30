import { Link } from "@tanstack/react-router";
import type { ArticleSummary } from "../types";
import { fmtShort } from "./Byline";

/** Airalo-style card. The whole card is one click target (the title link stretches over it). Hover: lifts by 6px (size unchanged), title underlined, arrow slides right, cover gets a light wash. */
export function BlogCard({ a }: { a: ArticleSummary }) {
  return (
    <article className="group relative cursor-pointer rounded-[24px] bg-white border border-line shadow-[0_4px_18px_rgba(11,18,21,.06)] overflow-hidden flex flex-col transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_14px_32px_rgba(11,18,21,.12)]">
      <Link to="/blog/$slug" params={{ slug: a.slug }} className="relative block bg-surface overflow-hidden" aria-label={a.title}>
        {a.coverUrl ? (
          <img src={a.coverUrl} alt={a.coverAlt ?? a.title} loading="lazy" className="w-full aspect-[16/10] object-cover" />
        ) : (
          <div className="aspect-[16/10] grid place-items-center bg-brand-soft text-brand-dark font-extrabold text-[36px]">{a.category}</div>
        )}
        <span aria-hidden className="absolute inset-0 bg-white/0 group-hover:bg-white/35 transition-colors duration-300" />
      </Link>
      <div className="p-6 flex flex-col gap-3 flex-1">
        <div className="text-[13px] text-font-secondary"><time dateTime={a.updatedAt}>{fmtShort(a.updatedAt)}</time> | {a.readingMinutes} minute read</div>
        <h2 className="text-[21px] font-semibold leading-snug">
          <Link to="/blog/$slug" params={{ slug: a.slug }} className="group-hover:underline decoration-2 underline-offset-4 after:content-[''] after:absolute after:inset-0 after:z-10">{a.title}</Link>
        </h2>
        <Link to="/blog/$slug" params={{ slug: a.slug }} tabIndex={-1} className="mt-auto pt-4 font-semibold text-[16px] inline-flex items-center gap-2">
          Read post <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-2">→</span>
        </Link>
      </div>
    </article>
  );
}
