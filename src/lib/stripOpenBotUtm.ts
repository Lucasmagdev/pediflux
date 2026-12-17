import { redirect } from "@tanstack/react-router";

export function stripOpenBotUtm(href: string, path: "/planos-v2" | "/planos-v3") {
  const url = new URL(href, "https://pediflux.com");
  const params = url.searchParams;
  if (params.get("utm_source")?.trim().toLowerCase() !== "openbot") return;

  for (const key of [...params.keys()]) {
    if (key.startsWith("utm_")) params.delete(key);
  }

  throw redirect({ href: `${path}${url.search}${url.hash}`, replace: true });
}
