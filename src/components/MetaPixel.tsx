import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

// Meta Pixel (anúncios). O ID é público, não é segredo.
const PIXEL_ID = "1171134385780995";

// Só páginas públicas de marketing e o retorno do checkout (/obrigado). O app (prontuário,
// pacientes, portal da família, agendamento) guarda dado de saúde: nada dele vai para a Meta (LGPD).
const PUBLIC_PATH = /^\/(?:$|planos\/?$|sobre\/?$|parceiros\/?$|obrigado\/?$|blog(?:\/|$))/;

// Plano escolhido no "Assinar", lido de volta em /obrigado (back_url do Mercado Pago).
const CHECKOUT_KEY = "pediflux:checkout";
const CHECKOUT_MAX_AGE = 24 * 60 * 60 * 1000;

type CheckoutPlan = { name: string; interval: "month" | "year"; value: number };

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

const planParams = (p: CheckoutPlan) => ({
  value: p.value,
  currency: "BRL",
  content_name: p.name,
  content_category: p.interval === "year" ? "anual" : "mensal",
});

/** Clique em "Assinar": InitiateCheckout e guarda o plano para o Purchase em /obrigado. */
export function trackCheckout(plan: CheckoutPlan) {
  trackPixel("InitiateCheckout", planParams(plan));
  try {
    localStorage.setItem(CHECKOUT_KEY, JSON.stringify({ ...plan, at: Date.now() }));
  } catch {
    // navegador sem storage: segue sem o Purchase
  }
}

/** Volta do Mercado Pago: Purchase uma vez só, com o plano do clique. */
function trackPurchase() {
  let plan: (CheckoutPlan & { at: number }) | null = null;
  try {
    plan = JSON.parse(localStorage.getItem(CHECKOUT_KEY) ?? "null");
    localStorage.removeItem(CHECKOUT_KEY);
  } catch {
    return;
  }
  if (!plan || Date.now() - plan.at > CHECKOUT_MAX_AGE) return;
  trackPixel("Purchase", planParams(plan));
}

export function MetaPixel() {
  const href = useRouterState({ select: (s) => s.location.href });

  useEffect(() => {
    if (!PUBLIC_PATH.test(window.location.pathname)) return;
    if (URL_WITH_TOKEN.test(window.location.href)) return;
    loadPixel();
    trackPixel("PageView");
    if (/^\/obrigado\/?$/.test(window.location.pathname)) trackPurchase();
  }, [href]);

  return null;
}
