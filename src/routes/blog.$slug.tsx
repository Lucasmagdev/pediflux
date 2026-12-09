import { createFileRoute, notFound } from "@tanstack/react-router";
import { Clock, ShieldAlert } from "lucide-react";
import { PostCard } from "@/components/public/PostCard";
import { PublicLayout, TrialBanner } from "@/components/public/PublicLayout";
import { Rich } from "@/components/public/Rich";
import {
  JsonLd,
  ORGANIZATION_LD,
  breadcrumbLd,
  faqLd,
  graph,
  pageHead,
} from "@/components/public/seo";
import {
  categoryById,
  formatDatePt,
  getPost,
  readingMinutes,
  relatedPosts,
  wordCount,
} from "@/content/blog";
import { SITE, absUrl } from "@/content/site";
import { PUBLIC_CACHE } from "@/lib/cache";

/** "Quais medidas acompanhar?" -> "quais-medidas-acompanhar". Usado nos links do sumário. */
const anchor = (h: string) =>
  h
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const Route = createFileRoute("/blog/$slug")({
  // Só o slug viaja para o navegador; o texto vem do módulo de conteúdo (já no HTML do servidor).
  loader: ({ params }) => {
    if (!getPost(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ loaderData }) => {
    const post = loaderData && getPost(loaderData.slug);
    if (!post) return {};
    return pageHead({
      title: post.title,
      description: post.description,
      path: `/blog/${post.slug}`,
      type: "article",
      published: SITE.published,
      section: categoryById(post.category).name,
      keywords: post.keywords,
    });
  },
  headers: () => PUBLIC_CACHE,
  component: ArticlePage,
});

function ArticlePage() {
  const { slug } = Route.useLoaderData();
  const post = getPost(slug)!;
  const cat = categoryById(post.category);
  const related = relatedPosts(post, 3);
  const url = absUrl(`/blog/${post.slug}`);

  const ld = graph(
    ORGANIZATION_LD,
    breadcrumbLd([
      { name: "PediFlux", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: cat.name, path: `/blog/categoria/${cat.id}` },
      { name: post.title, path: `/blog/${post.slug}` },
    ]),
    {
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: post.title,
      description: post.description,
      url,
      mainEntityOfPage: url,
      datePublished: SITE.published,
      dateModified: SITE.published,
      inLanguage: "pt-BR",
      articleSection: cat.name,
      keywords: post.keywords.join(", "),
      wordCount: wordCount(post),
      image: absUrl(SITE.logo),
      author: { "@type": "Organization", name: `Equipe ${SITE.name}`, url: SITE.url },
      publisher: { "@id": ORGANIZATION_LD["@id"] },
    },
    faqLd(post.faq),
  );

  return (
    <PublicLayout>
      <JsonLd data={ld} />
      <article className="mx-auto max-w-3xl px-4 pb-6 pt-10 sm:px-6">
        <nav aria-label="Você está em" className="text-sm text-muted-foreground">
          <a href="/blog" className="hover:text-navy">
            Blog
          </a>
          <span className="mx-2">/</span>
          <a href={`/blog/categoria/${cat.id}`} className="hover:text-navy">
            {cat.name}
          </a>
        </nav>

        <h1 className="mt-5 text-3xl font-extrabold leading-tight text-navy sm:text-[2.6rem] sm:leading-[1.15]">
          {post.title}
        </h1>
        <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span>
            Por <b className="text-navy">Equipe {SITE.name}</b>
          </span>
          <time dateTime={SITE.published}>{formatDatePt(SITE.published)}</time>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {readingMinutes(post)} min de leitura
          </span>
        </p>

        <p className="mt-8 border-l-4 border-teal pl-5 text-lg leading-8 text-navy/90">
          <Rich text={post.intro} />
        </p>

        <nav
          aria-label="Neste artigo"
          className="mt-8 rounded-2xl border border-border bg-card p-5 shadow-soft"
        >
          <p className="text-sm font-extrabold text-navy">Neste artigo</p>
          <ol className="mt-3 grid list-decimal gap-1.5 pl-5 text-sm marker:font-bold marker:text-teal">
            {post.sections.map((sec) => (
              <li key={sec.h}>
                <a href={`#${anchor(sec.h)}`} className="text-muted-foreground hover:text-teal">
                  {sec.h}
                </a>
              </li>
            ))}
            <li>
              <a href="#perguntas-frequentes" className="text-muted-foreground hover:text-teal">
                Perguntas frequentes
              </a>
            </li>
          </ol>
        </nav>

        <div className="mt-2">
          {post.sections.map((sec) => (
            <section key={sec.h} id={anchor(sec.h)} className="scroll-mt-24">
              <h2 className="mt-12 text-2xl font-extrabold leading-snug text-navy">{sec.h}</h2>
              {sec.p.map((para, i) => (
                <p key={i} className="mt-4 text-[17px] leading-8 text-foreground/90">
                  <Rich text={para} />
                </p>
              ))}
              {sec.ul && (
                <ul className="mt-4 grid list-disc gap-2 pl-6 text-[17px] leading-8 text-foreground/90 marker:text-teal">
                  {sec.ul.map((li, i) => (
                    <li key={i}>
                      <Rich text={li} />
                    </li>
                  ))}
                </ul>
              )}
              {sec.ol && (
                <ol className="mt-4 grid list-decimal gap-2 pl-6 text-[17px] leading-8 text-foreground/90 marker:font-bold marker:text-teal">
                  {sec.ol.map((li, i) => (
                    <li key={i}>
                      <Rich text={li} />
                    </li>
                  ))}
                </ol>
              )}
            </section>
          ))}
        </div>

        <section id="perguntas-frequentes" className="scroll-mt-24">
          <h2 className="mt-14 text-2xl font-extrabold text-navy">Perguntas frequentes</h2>
          <div className="mt-2">
            {post.faq.map((f) => (
              <div key={f.q} className="mt-6">
                <h3 className="text-lg font-bold text-navy">{f.q}</h3>
                <p className="mt-2 text-[17px] leading-8 text-foreground/90">
                  <Rich text={f.a} />
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-14">
          <TrialBanner title="Como o PediFlux ajuda nisso" text={post.cta} />
        </div>

        <p className="mt-6 flex items-start gap-2 rounded-xl bg-muted/60 p-4 text-xs leading-relaxed text-muted-foreground">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
          Conteúdo informativo sobre gestão de consultório. Não substitui orientação médica,
          jurídica ou contábil. Confira sempre as normas vigentes do seu conselho profissional.
        </p>
      </article>

      <aside aria-label="Continue lendo" className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <h2 className="text-xl font-extrabold text-navy">Continue lendo</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </aside>
    </PublicLayout>
  );
}
