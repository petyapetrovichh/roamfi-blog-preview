import { useState } from "react";
import { Link } from "@tanstack/react-router";
import type { ArticleList } from "../types";
import { AppCta } from "../components/ArticleBlocks";
import { BlogTitle } from "../components/BlogTitle";
import { BlogCard } from "../components/BlogCard";

export function BlogIndex({ list }: { list: ArticleList }) {
  const [q, setQ] = useState("");
  const items = list.items.filter((a) => a.title.toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <div className="mx-auto max-w-[1280px] px-4 pt-14 md:pt-24">
        <BlogTitle asHeading />
        <div className="mx-auto mt-10 max-w-[520px]">
          <label className="flex items-center justify-center gap-2 rounded-full bg-surface px-6 h-16">
            <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search the blog" className="bg-transparent outline-none text-[14px] w-[130px] [field-sizing:content] min-w-[130px] max-w-[320px] placeholder:text-font-secondary" />
          </label>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((a) => <BlogCard key={a.slug} a={a} />)}
        </div>
        {!items.length && <p className="text-center text-font-secondary mt-10">No articles found.</p>}
        {list.pages > 1 && <Pagination page={list.page} pages={list.pages} />}
        <div className="mt-12"><AppCta /></div>
      </div>
    </div>
  );
}


/** Airalo-style pager: 1 2 3 4 … last >. Current page is bold. */
function Pagination({ page, pages }: { page: number; pages: number }) {
  const nums: (number | "gap")[] = [];
  const add = (n: number) => { if (n >= 1 && n <= pages && !nums.includes(n)) nums.push(n); };
  [1, 2, 3, 4].forEach(add);
  if (page > 4) { nums.push("gap"); [page - 1, page, page + 1].forEach(add); }
  if (page + 1 < pages - 0 && !nums.includes(pages)) { nums.push("gap"); }
  add(pages);
  const cls = "w-10 h-10 grid place-items-center text-[17px]";
  return (
    <nav aria-label="Pagination" className="mt-12 flex gap-2 justify-center items-center">
      {nums.map((n, i) => n === "gap" ? <span key={"g" + i} className={cls}>…</span> : (
        <Link key={n} to="/blog" search={n > 1 ? { page: n } : {}} aria-current={n === page ? "page" : undefined} className={`${cls} ${n === page ? "font-extrabold" : "hover:underline"}`}>{n}</Link>
      ))}
      {page < pages && <Link to="/blog" search={{ page: page + 1 }} aria-label="Next page" className={cls}>›</Link>}
    </nav>
  );
}
