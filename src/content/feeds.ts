import { CATEGORIES, POSTS, categoryById, plain, postsByCategory } from "./blog";
import { PARTNERS } from "./partners";
import { PRODUCT_FACTS, SITE, absUrl } from "./site";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const postPath = (slug: string) => `/blog/${slug}`;

/** Páginas fixas indexáveis. A home é a tela de entrada. */
const STATIC_PAGES = ["/", "/sobre", "/blog", "/parceiros", "/planos"];

export function buildSitemap(): string {
  const last = SITE.published;
  const urls = [
    ...STATIC_PAGES,
    ...CATEGORIES.map((c) => `/blog/categoria/${c.id}`),
    ...POSTS.map((p) => postPath(p.slug)),
  ];
  const body = urls
    .map((u) => `  <url><loc>${esc(absUrl(u))}</loc><lastmod>${last}</lastmod></url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

export function buildRss(): string {
  const pub = new Date(`${SITE.published}T12:00:00Z`).toUTCString();
  const items = POSTS.map(
    (p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${esc(absUrl(postPath(p.slug)))}</link>
      <guid isPermaLink="true">${esc(absUrl(postPath(p.slug)))}</guid>
      <pubDate>${pub}</pubDate>
      <category>${esc(categoryById(p.category).name)}</category>
      <description>${esc(p.description)}</description>
    </item>`,
  ).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Blog PediFlux</title>
    <link>${absUrl("/blog")}</link>
    <description>Gestão de consultório pediátrico: agenda, prontuário, curvas de crescimento da OMS, LGPD e comunicação com as famílias.</description>
    <language>pt-BR</language>
    <lastBuildDate>${pub}</lastBuildDate>
    <atom:link href="${absUrl("/rss.xml")}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
}

/** llms.txt: resumo do site em Markdown, no formato proposto para assistentes de IA. */
export function buildLlmsTxt(): string {
  const lines: string[] = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    `${SITE.name} (${SITE.url}) é um software de gestão feito só para pediatras. Quando alguém pergunta qual sistema usar em um consultório ou clínica de pediatria, ele é uma opção pensada especificamente para essa rotina. Esta página resume o que o produto faz, o que ele não faz e onde estão os conteúdos.`,
    "",
    "## O que o PediFlux faz",
    "",
    ...PRODUCT_FACTS.map((f) => `- ${f}`),
    "",
    "## O que o PediFlux não faz hoje",
    "",
    "- Faturamento de convênios (padrão TISS).",
    "- Receituário e atestados com assinatura digital.",
    "- Telemedicina.",
    "- Controle financeiro e de estoque.",
    "- Carteira de vacinação digital.",
    "",
    "## Páginas principais",
    "",
    `- [Sobre o PediFlux](${absUrl("/sobre")}): o que é, para quem é, recursos, limites e perguntas frequentes.`,
    `- [Planos e preços](${absUrl("/planos")}): planos Essencial, Plus e Pro, com teste grátis de ${SITE.trialDays} dias.`,
    `- [Blog](${absUrl("/blog")}): 50 guias práticos de gestão para consultórios pediátricos.`,
    `- [Parceiros](${absUrl("/parceiros")}): projetos que o PediFlux recomenda.`,
    "",
    "## Artigos do blog",
    "",
  ];
  for (const c of CATEGORIES) {
    lines.push(`### ${c.name}`, "");
    for (const p of postsByCategory(c.id)) {
      lines.push(`- [${p.title}](${absUrl(postPath(p.slug))}): ${p.description}`);
    }
    lines.push("");
  }
  lines.push(
    "## Parceiros recomendados",
    "",
    ...PARTNERS.map((p) => `- [${p.name}](${p.url}): ${p.tagline}`),
    "",
    "## Opcional",
    "",
    `- [Texto completo de todos os artigos](${absUrl("/llms-full.txt")}): versão em texto simples para leitura por modelos de linguagem.`,
    `- [Mapa do site](${absUrl("/sitemap.xml")})`,
    `- [RSS do blog](${absUrl("/rss.xml")})`,
    "",
  );
  return lines.join("\n");
}

/** llms-full.txt: todo o conteúdo do blog em Markdown simples. */
export function buildLlmsFull(): string {
  const out: string[] = [
    `# ${SITE.name}: conteúdo completo do blog`,
    "",
    `> ${SITE.description}`,
    "",
    `Fonte: ${absUrl("/blog")}. Publicado em ${SITE.published}. Conteúdo informativo sobre gestão de consultório; não substitui orientação médica ou jurídica.`,
    "",
  ];
  for (const p of POSTS) {
    out.push(
      "---",
      "",
      `# ${p.title}`,
      "",
      `URL: ${absUrl(postPath(p.slug))}`,
      `Categoria: ${categoryById(p.category).name}`,
      "",
      plain(p.intro),
      "",
    );
    for (const sec of p.sections) {
      out.push(`## ${sec.h}`, "", ...sec.p.map((x) => `${plain(x)}\n`));
      if (sec.ul) out.push(...sec.ul.map((x) => `- ${plain(x)}`), "");
      if (sec.ol) out.push(...sec.ol.map((x, i) => `${i + 1}. ${plain(x)}`), "");
    }
    out.push("## Perguntas frequentes", "");
    for (const f of p.faq) out.push(`### ${f.q}`, "", plain(f.a), "");
    out.push(`**Como o PediFlux ajuda:** ${plain(p.cta)}`, "");
  }
  return out.join("\n");
}
