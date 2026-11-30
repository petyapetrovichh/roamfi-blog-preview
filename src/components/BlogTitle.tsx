import { Link } from "@tanstack/react-router";

/** The "Blog" word: same size and position on the index and on every article (like "Magazine" at Airalo). */
export function BlogTitle({ asHeading }: { asHeading: boolean }) {
  const cls = "block text-center text-[34px] md:text-[44px] font-medium leading-tight tracking-tight";
  return asHeading ? <h1 className={cls}>Blog</h1> : <Link to="/blog" className={cls}>Blog</Link>;
}
