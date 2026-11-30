import { HeadContent, Outlet, createRootRoute, createRoute, createRouter, createHashHistory, notFound, redirect } from "@tanstack/react-router";
import { Layout } from "./components/Layout";
import { BlogIndex } from "./pages/BlogIndex";
import { ArticlePage } from "./pages/ArticlePage";
import { getArticle, getRelated, listArticles } from "./api";
import { buildArticleHead, buildIndexHead } from "./seo/head";

/**
 * Code-based routes to keep the prototype in one file. The site uses file-based TanStack Router routes:
 *   src/routes/blog/index.tsx    -> this blogIndexRoute
 *   src/routes/blog/$slug.tsx    -> this articleRoute
 * Copy `loader`, `head` and the component as they are.
 */
const rootRoute = createRootRoute({
  component: () => (
    <>
      <HeadContent />
      <Layout><Outlet /></Layout>
    </>
  ),
  notFoundComponent: () => (
    <div className="mx-auto max-w-[800px] px-4 py-24 text-center">
      <h1 className="text-[40px] font-extrabold">404</h1>
      <p className="text-font-secondary mt-2">This page does not exist. (In production the server must also answer with HTTP 404.)</p>
    </div>
  ),
});

const blogIndexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/blog",
  validateSearch: (s: Record<string, unknown>): { page?: number } => ({
    ...(s.page ? { page: Number(s.page) } : {}),
  }),
  loaderDeps: ({ search }) => ({ page: search.page }),
  loader: ({ deps }) => listArticles(deps.page ?? 1),
  head: ({ loaderData }) => buildIndexHead(loaderData?.page ?? 1),
  component: function Index() {
    const list = blogIndexRoute.useLoaderData();
    return <BlogIndex list={list} />;
  },
});

const articleRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/blog/$slug",
  loader: async ({ params }) => {
    const article = await getArticle(params.slug);
    if (!article) throw notFound();
    return { article, related: await getRelated(article) };
  },
  head: ({ loaderData }) => (loaderData ? buildArticleHead(loaderData.article) : { meta: [], links: [], scripts: [] }),
  component: function ArticleRoute() {
    const { article, related } = articleRoute.useLoaderData();
    return <ArticlePage a={article} related={related} />;
  },
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  beforeLoad: () => { throw redirect({ to: "/blog" }); },
});

const routeTree = rootRoute.addChildren([homeRoute, blogIndexRoute, articleRoute]);
export const router = createRouter({ routeTree, defaultPreload: "intent", ...(import.meta.env.VITE_HASH ? { history: createHashHistory() } : {}) });

declare module "@tanstack/react-router" {
  interface Register { router: typeof router }
}
