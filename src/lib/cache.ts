/**
 * Cabeçalhos das páginas públicas (blog, parceiros, sobre).
 * O navegador sempre revalida; a CDN do Netlify guarda a página por 1 hora e entrega a versão
 * guardada enquanto busca uma nova. Cada deploy limpa a CDN, então nada fica desatualizado.
 */
export const PUBLIC_CACHE: Record<string, string> = {
  "Cache-Control": "public, max-age=0, must-revalidate",
  "Netlify-CDN-Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
};
