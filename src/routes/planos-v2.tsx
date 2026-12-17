import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Check, ShieldCheck } from "lucide-react";
import { PediFluxSalesV2 } from "@/components/public/PediFluxSalesV2";
import { Logo } from "@/components/pediflux/Logo";
import { trackCheckout } from "@/components/MetaPixel";
import { pageHead } from "@/components/public/seo";
import { PRICE_FROM, PRICES } from "@/content/site";
import { Button } from "@/components/ui/button";
import { isSupabaseConfigured, supabase } from "@/integrations/supabase/client";
import { stripOpenBotUtm } from "@/lib/stripOpenBotUtm";
import { cn } from "@/lib/utils";

// Protótipo: telas reais primeiro, vídeo depois. Fora do Google (noindex) até aprovação.
export const Route = createFileRoute("/planos-v2")({
  beforeLoad: ({ location }) => stripOpenBotUtm(location.href, "/planos-v2"),
  head: () =>
    pageHead({
      title: "Planos e preços do PediFlux",
      description: `Agenda, prontuário e histórico clínico para pediatria. Conheça também o App da Criança para a família. Planos a partir de ${PRICE_FROM} por mês.`,
      path: "/planos-v2",
      noindex: true,
    }),
  component: PlansPage,
});

type Interval = "month" | "year";
type Tier = "essencial" | "plus" | "pro";

interface PlanRow {
  tier: Tier;
  billing_interval: Interval;
  amount: number;
  checkout_url: string | null;
}

const TIERS: {
  tier: Tier;
  name: string;
  tagline: string;
  highlight?: boolean;
  features: string[];
}[] = [
  {
    tier: "essencial",
    name: "Essencial",
    tagline: "Para começar a organizar o consultório",
    features: [
      "Agenda e link de agendamento",
      "Prontuário com modelos de puericultura",
      "Curvas de crescimento automáticas",
      "Sinais vitais e exames",
      "5 GB de armazenamento",
    ],
  },
  {
    tier: "plus",
    name: "Plus",
    tagline: "Compartilhe consultas e exames com a família",
    highlight: true,
    features: [
      "Tudo do Essencial",
      "App da Criança (consultas, crescimento e exames)",
      "Relatórios básicos",
      "20 GB de armazenamento",
    ],
  },
  {
    tier: "pro",
    name: "Pro",
    tagline: "Para quem quer o máximo",
    features: [
      "Tudo do Plus",
      "Modelos de prontuário próprios",
      "100 GB de armazenamento",
      "Prioridade no suporte",
    ],
  },
];

// Preço exibido vem do código (PRICES, igual ao Mercado Pago). Do banco só vem o link de checkout.
const PRICE: Record<Tier, Record<Interval, number>> = PRICES;

const brl = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 0 });

function PlansPage() {
  const [interval, setInterval] = useState<Interval>("month");
  const [rows, setRows] = useState<PlanRow[]>([]);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    supabase
      .from("billing_plans")
      .select("tier, billing_interval, amount, checkout_url")
      .then(({ data }) => {
        if (data) setRows(data as unknown as PlanRow[]);
      });
  }, []);

  const get = (tier: Tier) => rows.find((r) => r.tier === tier && r.billing_interval === interval);

  return (
    <div className="min-h-screen bg-surface">
      <header className="sticky top-0 z-40 border-b border-teal/10 bg-surface/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Logo size="md" />
          <nav className="hidden items-center gap-6 text-sm font-semibold text-muted-foreground md:flex">
            <a href="#telas" className="hover:text-navy">
              Telas
            </a>
            <a href="#video" className="hover:text-navy">
              Vídeo
            </a>
            <a href="#comparar-planos" className="hover:text-navy">
              Planos
            </a>
            <a href="#duvidas-titulo" className="hover:text-navy">
              Dúvidas
            </a>
          </nav>
          <div className="flex items-center gap-4">
            <a href="/" className="text-sm font-semibold text-muted-foreground hover:text-navy">
              Já sou cliente
            </a>
            <a
              href="#comparar-planos"
              className="hidden rounded-xl bg-navy px-4 py-2.5 text-sm font-bold text-white sm:inline-flex"
            >
              Ver planos
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-32 pt-5 sm:px-6 sm:pb-20">
        <PediFluxSalesV2 />

        <section id="comparar-planos" aria-labelledby="planos-titulo" className="scroll-mt-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal">
              Planos mensais ou anuais
            </p>
            <h2 id="planos-titulo" className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">
              Escolha o plano e comece hoje
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Todos incluem agenda, prontuário e histórico clínico. O App da Criança está
              disponível no Plus e no Pro.
            </p>
            <div className="mt-8 inline-flex rounded-full bg-card p-1 shadow-soft">
              {(["month", "year"] as const).map((i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setInterval(i)}
                  className={cn(
                    "rounded-full px-5 py-2 text-sm font-semibold transition",
                    interval === i ? "bg-teal text-white" : "text-muted-foreground",
                  )}
                >
                  {i === "month" ? "Mensal" : "Anual"}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {TIERS.map((t) => {
              const row = get(t.tier);
              const price = PRICE[t.tier][interval];
              const monthly = interval === "year" ? price / 12 : price;
              return (
                <section
                  key={t.tier}
                  className={cn(
                    "relative flex flex-col rounded-[1.75rem] bg-card p-7 shadow-soft",
                    t.highlight && "ring-2 ring-teal shadow-lift lg:-my-3",
                  )}
                >
                  {t.highlight && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-brand px-4 py-1 text-xs font-bold text-white">
                      Mais escolhido
                    </span>
                  )}
                  <h2 className="text-xl font-extrabold">{t.name}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{t.tagline}</p>
                  <p className="mt-6 text-5xl font-extrabold tracking-tight text-navy">
                    {brl(Math.round(monthly))}
                    <span className="ml-1 text-base font-semibold text-muted-foreground">/mês</span>
                  </p>
                  <p className="mt-1 h-5 text-xs text-muted-foreground">
                    {interval === "year" ? `${brl(price)} cobrados uma vez por ano` : ""}
                  </p>
                  <ul className="mt-6 grid flex-1 grid-cols-1 gap-3 text-sm">
                    {t.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-navy">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" /> {f}
                      </li>
                    ))}
                  </ul>
                  <Button
                    size="lg"
                    variant={t.highlight ? "brand" : "outline"}
                    className="mt-8 w-full"
                    disabled={!row?.checkout_url}
                    asChild={!!row?.checkout_url}
                  >
                    {row?.checkout_url ? (
                      <a
                        href={row.checkout_url}
                        rel="noreferrer"
                        onClick={() => trackCheckout({ name: t.name, interval, value: price })}
                      >
                        Assinar {t.name}
                      </a>
                    ) : (
                      <span>Em breve</span>
                    )}
                  </Button>
                </section>
              );
            })}
          </div>

          <p className="mt-10 flex items-start justify-center gap-2 text-center text-sm text-muted-foreground">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-success" /> Pagamento seguro pelo
            Mercado Pago. Cancele a qualquer momento.
          </p>
          <p className="mt-2 text-center text-sm text-muted-foreground">
            Se a assinatura vencer, a conta fica em modo somente leitura: nenhum dado é apagado.
          </p>
          <p className="mx-auto mt-3 max-w-xl text-center text-xs leading-relaxed text-muted-foreground">
            Um plano marcado como “Em breve” ainda não está disponível para contratação nesta
            página.
          </p>
        </section>

        <section aria-labelledby="duvidas-titulo" className="mx-auto mt-16 max-w-3xl">
          <h2 id="duvidas-titulo" className="text-center text-2xl font-extrabold text-navy">
            Dúvidas comuns
          </h2>
          <div className="mt-6 divide-y divide-teal/10 rounded-2xl border border-teal/10 bg-card px-5 sm:px-7">
            {[
              {
                question: "Preciso instalar alguma coisa?",
                answer: "Não. O PediFlux é acessado pelo navegador, no computador ou no celular.",
              },
              {
                question: "E se eu cancelar ou a assinatura vencer?",
                answer: "A conta fica em modo somente leitura. Nenhum dado é apagado.",
              },
              {
                question: "Como a família acessa o App da Criança?",
                answer:
                  "A família recebe um link exclusivo e abre no navegador, sem senha nem instalação. O App da Criança está disponível nos planos Plus e Pro.",
              },
              {
                question: "Quais curvas de crescimento o sistema usa?",
                answer:
                  "Os Padrões de Crescimento da OMS (0 a 5 anos) e a Referência da OMS de 2007 (5 a 19 anos), com percentil, escore Z e idade corrigida para prematuros.",
              },
              {
                question: "Quero organizar agenda e prontuário. Por onde começo?",
                answer:
                  "O Essencial reúne agenda, link de agendamento, prontuário com modelos de puericultura, curvas de crescimento, sinais vitais e exames. Compare acima o armazenamento e os recursos de cada plano.",
              },
              {
                question: "Quero que a família acompanhe as informações.",
                answer:
                  "No App da Criança, a família pode confirmar presença, consultar o histórico de consultas, acompanhar o crescimento e ver os exames que você compartilhar.",
              },
              {
                question: "Posso usar modelos próprios de prontuário?",
                answer:
                  "O plano Pro inclui modelos de prontuário próprios, além dos recursos do Plus. Os recursos e valores estão detalhados na comparação acima.",
              },
            ].map(({ question, answer }) => (
              <details key={question} className="group py-5">
                <summary className="cursor-pointer text-sm font-bold leading-relaxed text-navy sm:text-base">
                  {question}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mx-auto mt-16 max-w-3xl rounded-[1.75rem] bg-navy px-6 py-10 text-center text-white sm:px-10">
          <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
            Agenda, prontuário e histórico clínico em um só lugar.
          </h2>
          <p className="mt-3 text-white/75">
            Planos a partir de {PRICE_FROM} por mês. Cancele quando quiser.
          </p>
          <a
            href="#comparar-planos"
            className="mt-6 inline-flex rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-navy"
          >
            Escolher meu plano
          </a>
        </section>
      </main>
    </div>
  );
}
