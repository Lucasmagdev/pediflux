import { absUrl, PRICES, SITE } from "@/content/site";

interface HeadInput {
  /** Título da aba/resultado de busca, sem o sufixo da marca. */
  title: string;
  description: string;
  /** Caminho canônico, começando com "/". */
  path: string;
  type?: "website" | "article";
  /** ISO (yyyy-mm-dd), só para artigos. */
  published?: string;
  section?: string;
  keywords?: string[];
  /** true = não indexar. */
  noindex?: boolean;
}

/**
 * Metadados de uma página pública: título, descrição, canonical, Open Graph e Twitter.
 * Tudo é renderizado no servidor (SSR), então o Google e as IAs recebem o HTML já completo.
 */
export function pageHead(i: HeadInput) {
  const url = absUrl(i.path);
  const title = i.title.includes(SITE.name) ? i.title : `${i.title} | ${SITE.name}`;
  const image = absUrl(SITE.logo);
  const meta: Record<string, string>[] = [
    { title },
    { name: "description", content: i.description },
    { property: "og:title", content: title },
    { property: "og:description", content: i.description },
    { property: "og:type", content: i.type ?? "website" },
    { property: "og:url", content: url },
    { property: "og:site_name", content: SITE.name },
    { property: "og:locale", content: SITE.locale },
    { property: "og:image", content: image },
    { property: "og:image:alt", content: "Logo do PediFlux" },
    { name: "twitter:card", content: "summary" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: i.description },
    { name: "twitter:image", content: image },
    {
      name: "robots",
      content: i.noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large",
    },
  ];
  if (i.keywords?.length) meta.push({ name: "keywords", content: i.keywords.join(", ") });
  if (i.type === "article") {
    if (i.published) meta.push({ property: "article:published_time", content: i.published });
    if (i.section) meta.push({ property: "article:section", content: i.section });
    meta.push({ property: "article:author", content: `Equipe ${SITE.name}` });
  }
  return {
    meta,
    links: [{ rel: "canonical", href: url }],
  };
}

/** Dados estruturados (JSON-LD). O "<" é escapado para o JSON nunca fechar a tag <script>. */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const ORGANIZATION_LD = {
  "@type": "Organization",
  "@id": `${SITE.url}/#organization`,
  name: SITE.name,
  url: SITE.url,
  logo: absUrl(SITE.logo),
  description: SITE.description,
};

export const SOFTWARE_LD = {
  "@type": "SoftwareApplication",
  "@id": `${SITE.url}/#software`,
  name: SITE.name,
  url: SITE.url,
  description: SITE.description,
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Gestão de consultório médico (pediatria)",
  operatingSystem: "Web (navegador, computador e celular)",
  inLanguage: "pt-BR",
  publisher: { "@id": `${SITE.url}/#organization` },
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "BRL",
    lowPrice: String(PRICES.essencial.month),
    highPrice: String(PRICES.pro.month),
    offerCount: 3,
    url: absUrl("/planos"),
  },
};

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    name: it.name,
    item: absUrl(it.path),
  })),
});

export const faqLd = (faq: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

/** Envelopa vários objetos em um único @graph. */
export const graph = (...nodes: unknown[]) => ({
  "@context": "https://schema.org",
  "@graph": nodes,
});
