import { createFileRoute, notFound } from "@tanstack/react-router";
import { PostCard } from "@/components/public/PostCard";
import { PublicLayout, TrialBanner } from "@/components/public/PublicLayout";
import { JsonLd, ORGANIZATION_LD, breadcrumbLd, graph, pageHead } from "@/components/public/seo";
import { CATEGORIES, categoryById, postsByCategory, type CategoryId } from "@/content/blog";
import { SITE, absUrl } from "@/content/site";
import { PUBLIC_CACHE } from "@/lib/cache";

const isCategory = (id: string): id is CategoryId => CATEGORIES.some((c) => c.id === id);

export const Route = createFileRoute("/blog/categoria/$id")({
  loader: ({ params }) => {
    if (!isCategory(params.id)) throw notFound();
    return { id: params.id };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const c = categoryById(loaderData.id);
    return pageHead({
      title: `${c.name}: artigos do blog PediFlux`,
      description: c.description,
      path: `/blog/categoria/${c.id}`,
    });
  },
  headers: () => PUBLIC_CACHE,
  component: CategoryPage,
});

function CategoryPage() {
  const { id } = Route.useLoaderData();
  const c = categoryById(id);
  const posts = postsByCategory(id);
  const ld = graph(
    ORGANIZATION_LD,
    breadcrumbLd([
      { name: "PediFlux", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: c.name, path: `/blog/categoria/${c.id}` },
    ]),
    {
      "@type": "CollectionPage",
      name: `${c.name} | Blog ${SITE.name}`,
      description: c.description,
      url: absUrl(`/blog/categoria/${c.id}`),
      inLanguage: "pt-BR",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: posts.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: absUrl(`/blog/${p.slug}`),
          name: p.title,
        })),
      },
    },
  );

  return (
    <PublicLayout>
      <JsonLd data={ld} />
      <div className="mx-auto max-w-6xl px-4 pb-4 pt-10 sm:px-6">
        <nav aria-label="Você está em" className="text-sm text-muted-foreground">
          <a href="/" className="hover:text-navy">
            PediFlux
          </a>
          <span className="mx-2">/</span>
          <a href="/blog" className="hover:text-navy">
            Blog
          </a>
          <span className="mx-2">/</span>
          <span className="font-semibold text-navy">{c.name}</span>
        </nav>
        <h1 className="mt-5 text-3xl font-extrabold text-navy sm:text-4xl">{c.name}</h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
          {c.description}
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <div key={p.slug} className="relative">
              <PostCard post={p} showCategory={false} />
            </div>
          ))}
        </div>

        <nav aria-label="Outras categorias" className="mt-12">
          <h2 className="text-lg font-extrabold text-navy">Outras categorias</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {CATEGORIES.filter((x) => x.id !== c.id).map((x) => (
              <a
                key={x.id}
                href={`/blog/categoria/${x.id}`}
                className="rounded-full border border-border bg-card px-3.5 py-1.5 text-sm font-semibold text-muted-foreground transition hover:border-teal hover:text-navy"
              >
                {x.name}
              </a>
            ))}
          </div>
        </nav>

        <div className="mt-12">
          <TrialBanner
            title="Gestão pediátrica em um só lugar"
            text="Agenda, prontuário e curvas de crescimento da OMS para o seu consultório. Teste grátis, sem cartão."
          />
        </div>
      </div>
    </PublicLayout>
  );
}
