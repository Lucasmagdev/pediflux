import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

// Meta Pixel (anúncios). O ID é público, não é segredo.
const PIXEL_ID = "1171134385780995";

// Só páginas públicas de marketing. O app (prontuário, pacientes, portal da família,
// agendamento) guarda dado de saúde: nada dele pode ir para a Meta (LGPD).
const PUBLIC_PATH = /^\/(?:$|planos\/?$|sobre\/?$|parceiros\/?$|blog(?:\/|$))/;

// Links de login/convite carregam token na URL; o pixel mandaria a URL inteira.
const URL_WITH_TOKEN = /access_token|refresh_token|[?&#](?:code|token|token_hash)=/;

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: Fbq;
  loaded: boolean;
  version: string;
  disablePushState?: boolean;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

function loadPixel() {
  if (window.fbq) return;
  const n = function (...args: unknown[]) {
    if (n.callMethod) n.callMethod(...args);
    else n.queue.push(args);
  } as Fbq;
  n.push = n;
  n.loaded = true;
  n.version = "2.0";
  n.queue = [];
  // SPA: nós mesmos mandamos o PageView, só nas páginas públicas. Sem isso o pixel
  // registraria sozinho toda troca de rota, inclusive dentro do app.
  n.disablePushState = true;
  window.fbq = n;
  if (!window._fbq) window._fbq = n;

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);

  // Sem coleta automática de cliques e textos da página.
  n("set", "autoConfig", false, PIXEL_ID);
  n("init", PIXEL_ID);
}

/** Evento padrão do pixel; ignora se o pixel não foi carregado (fora das páginas públicas). */
export function trackPixel(event: string, params?: Record<string, unknown>) {
  window.fbq?.("track", event, params);
}

export function MetaPixel() {
  const href = useRouterState({ select: (s) => s.location.href });

  useEffect(() => {
    if (!PUBLIC_PATH.test(window.location.pathname)) return;
    if (URL_WITH_TOKEN.test(window.location.href)) return;
    loadPixel();
    trackPixel("PageView");
  }, [href]);

  return null;
}
