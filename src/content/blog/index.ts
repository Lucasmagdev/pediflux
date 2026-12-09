import { EXTRAS_A } from "./extras-a";
import { EXTRAS_B } from "./extras-b";
import { agenda } from "./posts/agenda";
import { comunicacao } from "./posts/comunicacao";
import { crescer } from "./posts/crescer";
import { crescimento } from "./posts/crescimento";
import { gestao } from "./posts/gestao";
import { legal } from "./posts/legal";
import { prontuario } from "./posts/prontuario";
import { software } from "./posts/software";
import { CATEGORIES, type CategoryId, type Post } from "./types";

export { CATEGORIES, categoryById } from "./types";
export type { Category, CategoryId, Faq, Post, Section } from "./types";

const EXTRAS = { ...EXTRAS_A, ...EXTRAS_B };

/** Os 50 artigos, agrupados na ordem das categorias, já com a seção prática extra de cada um. */
export const POSTS: Post[] = [
  ...gestao,
  ...agenda,
  ...prontuario,
  ...crescimento,
  ...legal,
  ...comunicacao,
  ...software,
  ...crescer,
].map((p) => (EXTRAS[p.slug] ? { ...p, sections: [...p.sections, ...EXTRAS[p.slug]!] } : p));

const BY_SLUG = new Map(POSTS.map((p) => [p.slug, p]));

export const getPost = (slug: string) => BY_SLUG.get(slug);

export const postsByCategory = (id: CategoryId) => POSTS.filter((p) => p.category === id);

/** Texto puro (sem a marcação **negrito** e [link](url)). */
export const plain = (text: string) =>
  text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*(.+?)\*\*/g, "$1");

/** Todo o texto do artigo, em linhas. Usado para contagem de palavras e llms-full.txt. */
export function postLines(post: Post): string[] {
  const out: string[] = [post.intro];
  for (const sec of post.sections) {
    out.push(sec.h, ...sec.p, ...(sec.ul ?? []), ...(sec.ol ?? []));
  }
  for (const f of post.faq) out.push(f.q, f.a);
  out.push(post.cta);
  return out.map(plain);
}

export const wordCount = (post: Post) =>
  postLines(post).join(" ").split(/\s+/).filter(Boolean).length;

export const readingMinutes = (post: Post) => Math.max(2, Math.round(wordCount(post) / 200));

/** Até `n` artigos relacionados: os indicados primeiro, depois os da mesma categoria. */
export function relatedPosts(post: Post, n = 3): Post[] {
  const picked: Post[] = [];
  const add = (p?: Post) => {
    if (p && p.slug !== post.slug && !picked.includes(p)) picked.push(p);
  };
  post.related?.forEach((slug) => add(getPost(slug)));
  postsByCategory(post.category).forEach(add);
  POSTS.forEach(add);
  return picked.slice(0, n);
}

export const PUBLISHED = "2026-12-09";

/** Datas no formato legível em pt-BR, sem depender do fuso do servidor. */
export function formatDatePt(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const meses = [
    "janeiro",
    "fevereiro",
    "março",
    "abril",
    "maio",
    "junho",
    "julho",
    "agosto",
    "setembro",
    "outubro",
    "novembro",
    "dezembro",
  ];
  return `${d} de ${meses[(m ?? 1) - 1]} de ${y}`;
}

export const categoryCounts = () =>
  CATEGORIES.map((c) => ({ ...c, count: postsByCategory(c.id).length }));
