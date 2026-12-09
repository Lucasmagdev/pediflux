import { createFileRoute } from "@tanstack/react-router";
import { PostCard } from "@/components/public/PostCard";
import { PublicLayout, TrialBanner } from "@/components/public/PublicLayout";
import { JsonLd, ORGANIZATION_LD, breadcrumbLd, graph, pageHead } from "@/components/public/seo";
import { CATEGORIES, POSTS, postsByCategory } from "@/content/blog";
import { SITE, absUrl } from "@/content/site";
import { PUBLIC_CACHE } from "@/lib/cache";

const TITLE = "Blog PediFlux: gestão para consultórios pediátricos";
const DESCRIPTION =
  "50 guias práticos para o pediatra organizar o consultório: agenda, prontuário eletrônico, curvas de crescimento da OMS, LGPD, WhatsApp e como escolher um sistema.";

export const Route = createFileRoute("/blog/")({
  head: () => pageHead({ title: TITLE, description: DESCRIPTION, path: "/blog" }),
  headers: () => PUBLIC_CACHE,
  component: BlogIndex,
});

function BlogIndex() {
  const ld = graph(
    ORGANIZATION_LD,
    breadcrumbLd([
      { name: "PediFlux", path: "/" },
      { name: "Blog", path: "/blog" },
    ]),
    {
      "@type": "Blog",
      "@id": `${SITE.url}/blog#blog`,
      name: "Blog PediFlux",
      url: absUrl("/blog"),
      description: DESCRIPTION,
      inLanguage: "pt-BR",
      publisher: { "@id": ORGANIZATION_LD["@id"] },
      blogPost: POSTS.map((p) => ({
        "@type": "BlogPosting",
        headline: p.title,
        url: absUrl(`/blog/${p.slug}`),
        datePublished: SITE.published,
      })),
    },
  );

  return (
    <PublicLayout>
      <JsonLd data={ld} />
      <section className="relative overflow-hidden bg-gradient-hero text-white">
        <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-28 left-10 h-72 w-72 rounded-full bg-teal/30 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="text-sm font-bold uppercase tracking-wide text-white/70">Blog</p>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold leading-tight !text-white sm:text-5xl">
            Gestão para consultórios pediátricos, sem complicação
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            {POSTS.length} guias práticos escritos para o pediatra: agenda, prontuário, curvas de
            crescimento da OMS, LGPD e a comunicação com as famílias.
          </p>
          <nav aria-label="Categorias" className="mt-8 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="rounded-full bg-white/12 px-3.5 py-1.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/22"
              >
                {c.name}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        {CATEGORIES.map((c) => (
          <section key={c.id} id={c.id} className="scroll-mt-24 pb-14 last:pb-0">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-2xl font-extrabold text-navy">{c.name}</h2>
                <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{c.description}</p>
              </div>
              <a
                href={`/blog/categoria/${c.id}`}
                className="text-sm font-semibold text-teal hover:underline"
              >
                Ver os {postsByCategory(c.id).length} artigos
              </a>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {postsByCategory(c.id).map((p) => (
                <div key={p.slug} className="relative">
                  <PostCard post={p} showCategory={false} />
                </div>
              ))}
            </div>
          </section>
        ))}

        <div className="mt-6">
          <TrialBanner
            title="Coloque em prática no seu consultório"
            text="O PediFlux reúne agenda, prontuário com modelos de puericultura e curvas de crescimento da OMS. Teste com consultas reais, sem cartão."
          />
        </div>
      </div>
    </PublicLayout>
  );
}
