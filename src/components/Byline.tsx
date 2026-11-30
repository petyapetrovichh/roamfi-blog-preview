import type { ArticleSummary } from "../types";

export const fmtDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export const fmtShort = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });

/** Author, role, dates and reading time: visible on the page AND mirrored in JSON-LD (see seo/head.ts). */
export function Byline({ a }: { a: Pick<ArticleSummary, "author"> }) {
  return (
    <div className="flex items-center gap-3">
      {a.author.avatarUrl ? (
        <img src={a.author.avatarUrl} alt="" className="w-11 h-11 rounded-full object-cover" />
      ) : (
        <span className="grid place-items-center w-11 h-11 rounded-full bg-brand text-ink font-bold text-[17px]">{a.author.name[0]}</span>
      )}
      <span className="text-[18px] font-semibold">{a.author.name}</span>
    </div>
  );
}
