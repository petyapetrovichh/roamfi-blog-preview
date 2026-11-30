import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { Children, isValidElement } from "react";
import { PromoBanner, parsePromo } from "./PromoBanner";

/** Markdown -> plain semantic HTML. Tables become real <table> (crawlers and agents read them), images get <figure>. */
export function Markdown({ md }: { md: string }) {
  return (
    <div className="prose-rf">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSlug]}
        components={{
          // ```promo blocks become the promo template (code, optional title and subtitle)
          pre: ({ children }) => {
            const el = Children.toArray(children)[0];
            if (isValidElement(el)) {
              const p = el.props as { className?: string; children?: unknown };
              if (p.className?.includes("language-promo")) {
                const promo = parsePromo(String(p.children ?? ""));
                if (promo) return <PromoBanner {...promo} />;
              }
            }
            return <pre>{children}</pre>;
          },
          table: ({ children }) => <div className="table-wrap"><table>{children}</table></div>,
          img: ({ src, alt }) => (
            <figure>
              <img src={src} alt={alt ?? ""} loading="lazy" />
              {alt ? <figcaption>{alt}</figcaption> : null}
            </figure>
          ),
          a: ({ href, children }) => {
            const external = href?.startsWith("http") && !href.includes("roamfi.net");
            return <a href={href} {...(external ? { rel: "noopener nofollow", target: "_blank" } : {})}>{children}</a>;
          },
        }}
      >
        {md}
      </ReactMarkdown>
    </div>
  );
}
