import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  CalendarCheck,
  Check,
  FileText,
  LineChart,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { PediFluxSales } from "@/components/public/PediFluxSales";
import { Logo } from "@/components/pediflux/Logo";
import { trackCheckout } from "@/components/MetaPixel";
import { pageHead } from "@/components/public/seo";
import { PRICE_FROM, PRICES } from "@/content/site";
import { Button } from "@/components/ui/button";
import { isSupabaseConfigured, supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/planos")({
  head: () =>
    pageHead({
      title: "Planos e preços do PediFlux",
      description: `Conheça o PediFlux em uma demonstração: agenda, prontuário e curvas de crescimento da OMS para pediatras. Compare os planos a partir de ${PRICE_FROM} por mês.`,
      path: "/planos",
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
    tagline: "Fidelize as famílias com o portal da mãe",
    highlight: true,
    features: [
      "Tudo do Essencial",
      "Portal da família (consultas, curva e exames)",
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
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
        <Logo size="md" />
        <a href="/" className="text-sm font-semibold text-muted-foreground hover:text-navy">
          Já sou cliente
        </a>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-20 pt-5 sm:px-6">
        <PediFluxSales />

        <section
          aria-labelledby="portal-titulo"
          className="my-16 overflow-hidden rounded-[2rem] bg-card p-6 shadow-soft sm:p-10"
        >
          <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <span className="inline-block rounded-full bg-teal/10 px-3 py-1 text-xs font-bold text-teal">
                Portal da Família · incluído nos planos Plus e Pro
              </span>
              <h2 id="portal-titulo" className="mt-4 text-2xl font-extrabold sm:text-4xl">
                A mãe acompanha pelo celular. Você recebe menos mensagens.
              </h2>
              <p className="mt-3 text-base text-muted-foreground">
                Você envia um link seguro e a família abre no celular, sem instalar app.
              </p>
              <ul className="mt-6 grid gap-4 text-sm">
                {[
                  [
                    CalendarCheck,
                    "Próxima consulta à vista",
                    "A mãe vê data e horário e confirma presença com um toque.",
                  ],
                  [
                    LineChart,
                    "Curva de crescimento",
                    "Peso, altura e perímetro cefálico do filho, num gráfico simples.",
                  ],
                  [
                    FileText,
                    "Exames em PDF",
                    "Exames e documentos disponíveis quando ela precisar.",
                  ],
                  [
                    MessageCircle,
                    "Menos perguntas no WhatsApp",
                    "Data, curva e exames ficam no portal, sem você reenviar.",
                  ],
                ].map(([Icon, title, text]) => {
                  const I = Icon as typeof Check;
                  return (
                    <li key={title as string} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal/10 text-teal">
                        <I className="h-5 w-5" />
                      </span>
                      <span className="text-navy">
                        <strong className="block font-bold">{title as string}</strong>
                        <span className="text-muted-foreground">{text as string}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
              <Button size="lg" variant="brand" className="mt-8 w-full sm:w-auto" asChild>
                <a href="#comparar-planos">Quero o portal: ver planos</a>
              </Button>
            </div>
            <div className="grid grid-cols-2 items-start gap-3 sm:grid-cols-3 sm:gap-5">
              {[
                [
                  "portal-inicio",
                  "Início do portal: próxima consulta e botão de confirmar presença",
                  "",
                ],
                ["portal-curva", "Curva de crescimento do peso no portal", "sm:mt-10"],
                ["portal-consultas", "Lista de consultas no portal", "hidden sm:block"],
              ].map(([f, alt, extra]) => (
                <img
                  key={f}
                  src={`/media/planos/${f}.webp`}
                  alt={alt}
                  width={560}
                  height={1212}
                  loading="lazy"
                  className={cn("w-full rounded-[1.5rem] border border-border shadow-lift", extra)}
                />
              ))}
            </div>
          </div>
          <p className="mt-6 text-xs text-muted-foreground">
            Telas do portal com dados de exemplo.
          </p>
        </section>

        <section id="comparar-planos" aria-labelledby="planos-titulo" className="scroll-mt-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal">
              Escolha como organizar sua rotina
            </p>
            <h2 id="planos-titulo" className="mt-3 text-3xl font-extrabold text-navy sm:text-4xl">
              Um plano para cada consultório
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Compare os recursos e escolha o ideal para o seu consultório.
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
          <p className="mx-auto mt-3 max-w-xl text-center text-xs leading-relaxed text-muted-foreground">
            Um plano marcado como “Em breve” ainda não está disponível para contratação nesta
            página.
          </p>
        </section>

        <section aria-labelledby="duvidas-titulo" className="mx-auto mt-16 max-w-3xl">
          <h2 id="duvidas-titulo" className="text-center text-2xl font-extrabold text-navy">
            O que faz sentido para sua rotina?
          </h2>
          <div className="mt-6 divide-y divide-teal/10 rounded-2xl border border-teal/10 bg-card px-5 sm:px-7">
            {[
              {
                question: "Quero organizar agenda e prontuário. Por onde começo?",
                answer:
                  "O Essencial reúne agenda, link de agendamento, prontuário com modelos de puericultura, curvas de crescimento, sinais vitais e exames. Compare acima o armazenamento e os recursos de cada plano.",
              },
              {
                question: "Quero que a família acompanhe as informações.",
                answer:
                  "O Portal da Família está disponível nos planos Plus e Pro, com consultas, curva de crescimento e exames.",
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
      </main>
    </div>
  );
}
