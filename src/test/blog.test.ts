import { describe, expect, it } from "vitest";

import { CATEGORIES, POSTS, getPost, relatedPosts, wordCount } from "@/content/blog";
import { PARTNERS } from "@/content/partners";
import { PRICES } from "@/content/site";

const linksIn = (text: string) => [...text.matchAll(/\]\((\/[^)]*)\)/g)].map((m) => m[1]!);

describe("blog PediFlux", () => {
  it("tem exatamente 50 artigos", () => {
    expect(POSTS).toHaveLength(50);
  });

  it("slugs, títulos e descrições são únicos", () => {
    expect(new Set(POSTS.map((p) => p.slug)).size).toBe(POSTS.length);
    expect(new Set(POSTS.map((p) => p.title)).size).toBe(POSTS.length);
    expect(new Set(POSTS.map((p) => p.description)).size).toBe(POSTS.length);
  });

  it("títulos de seção não se repetem dentro do artigo (os links do sumário dependem disso)", () => {
    const anchor = (h: string) =>
      h
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-");
    for (const p of POSTS) {
      const ids = p.sections.map((x) => anchor(x.h));
      expect(new Set(ids).size, p.slug).toBe(ids.length);
      expect(ids.includes("perguntas-frequentes"), p.slug).toBe(false);
    }
  });

  it("slugs são seguros para URL", () => {
    for (const p of POSTS) expect(p.slug, p.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("título e descrição cabem nos resultados de busca", () => {
    for (const p of POSTS) {
      expect(p.title.length, `título: ${p.slug}`).toBeLessThanOrEqual(66);
      expect(p.description.length, `descrição: ${p.slug}`).toBeGreaterThanOrEqual(100);
      expect(p.description.length, `descrição: ${p.slug}`).toBeLessThanOrEqual(175);
    }
  });

  it("cada categoria tem artigos e cada artigo tem categoria válida", () => {
    const ids = new Set(CATEGORIES.map((c) => c.id));
    for (const p of POSTS) expect(ids.has(p.category), p.slug).toBe(true);
    for (const c of CATEGORIES) {
      expect(POSTS.filter((p) => p.category === c.id).length, c.id).toBeGreaterThanOrEqual(4);
    }
  });

  it("cada artigo tem corpo, perguntas frequentes e chamada final", () => {
    for (const p of POSTS) {
      expect(p.sections.length, p.slug).toBeGreaterThanOrEqual(4);
      expect(p.faq.length, p.slug).toBeGreaterThanOrEqual(2);
      expect(p.cta.length, p.slug).toBeGreaterThan(30);
      expect(wordCount(p), p.slug).toBeGreaterThanOrEqual(290);
      expect(p.sections.length, p.slug).toBeGreaterThanOrEqual(5);
    }
  });

  it("artigos relacionados e links internos apontam para páginas que existem", () => {
    const fixed = new Set(["/blog", "/planos", "/parceiros", "/sobre", "/"]);
    for (const p of POSTS) {
      for (const r of p.related ?? []) expect(getPost(r), `${p.slug} -> related ${r}`).toBeTruthy();
      const text = [
        p.intro,
        p.cta,
        ...p.sections.flatMap((s) => [...s.p, ...(s.ul ?? []), ...(s.ol ?? [])]),
        ...p.faq.map((f) => f.a),
      ].join("\n");
      for (const href of linksIn(text)) {
        const ok = fixed.has(href) || (href.startsWith("/blog/") && getPost(href.slice(6)));
        expect(ok, `${p.slug} -> ${href}`).toBeTruthy();
      }
    }
  });

  it("sempre devolve 3 artigos relacionados, sem repetir o próprio", () => {
    for (const p of POSTS) {
      const rel = relatedPosts(p);
      expect(rel).toHaveLength(3);
      expect(rel.some((r) => r.slug === p.slug)).toBe(false);
    }
  });

  it("as chamadas finais não prometem recursos que o PediFlux não tem", () => {
    // Se a chamada fala de convênio, TISS, telemedicina, receituário ou certificação,
    // precisa ser para dizer que o PediFlux NÃO faz (ou para mandar perguntar ao fornecedor).
    const sensivel = /tiss|conv[eê]nio|telemedicina|receitu|sbis|certifica/i;
    const negacao = /\bn[aã]o\b|\bsem\b|pergunte/i;
    for (const p of POSTS) {
      if (sensivel.test(p.cta)) expect(p.cta, p.slug).toMatch(negacao);
    }
  });
});

describe("preços", () => {
  it("mensal 47 / 97 / 197 e anual = 10× o mensal (2 meses de desconto)", () => {
    expect(PRICES.essencial.month).toBe(47);
    expect(PRICES.plus.month).toBe(97);
    expect(PRICES.pro.month).toBe(197);
    for (const p of Object.values(PRICES)) expect(p.year).toBe(p.month * 10);
  });
});

describe("parceiros", () => {
  it("são 5, com URL https e textos preenchidos", () => {
    expect(PARTNERS).toHaveLength(5);
    for (const p of PARTNERS) {
      expect(p.url, p.id).toMatch(/^https:\/\//);
      expect(p.tagline.length, p.id).toBeGreaterThan(20);
      expect(p.what.length, p.id).toBeGreaterThan(40);
      expect(p.forWho.length, p.id).toBeGreaterThan(20);
    }
  });
});
