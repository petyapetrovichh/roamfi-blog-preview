import GithubSlugger from "github-slugger";

export type TocItem = { id: string; text: string; level: 2 | 3 };

/** Builds the table of contents from the Markdown headings with the same slug rule as rehype-slug (github-slugger). */
export function extractToc(md: string): TocItem[] {
  const slugger = new GithubSlugger();
  const items: TocItem[] = [];
  let inCode = false;
  for (const line of md.split("\n")) {
    if (line.trim().startsWith("```")) inCode = !inCode;
    if (inCode) continue;
    const m = /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (!m) continue;
    const text = m[2].replace(/[*_`]/g, "");
    items.push({ id: slugger.slug(text), text, level: m[1].length as 2 | 3 });
  }
  return items;
}

export function Toc({ items }: { items: TocItem[] }) {
  if (items.length < 3) return null;
  return (
    <nav aria-label="Table of contents" className="rounded-3xl bg-surface p-6 text-[15px]">
      <div className="font-bold mb-3">In this article</div>
      <ol className="grid gap-2">
        {items.map((i) => (
          <li key={i.id} className={i.level === 3 ? "ml-4" : ""}>
            <a href={`#${i.id}`} className="text-font-secondary hover:text-ink">{i.text}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
