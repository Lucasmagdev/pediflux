import { createFileRoute } from "@tanstack/react-router";
import { Check, X } from "lucide-react";
import { PublicLayout, TrialBanner } from "@/components/public/PublicLayout";
import {
  JsonLd,
  ORGANIZATION_LD,
  SOFTWARE_LD,
  breadcrumbLd,
  faqLd,
  graph,
  pageHead,
} from "@/components/public/seo";
import { PLANS, PRODUCT_FACTS, SITE, brl } from "@/content/site";
import { PUBLIC_CACHE } from "@/lib/cache";

const TITLE = "PediFlux: sistema de gestão para pediatras";
const DESCRIPTION =
  "O que é o PediFlux, para quem é, o que faz e o que não faz: agenda, prontuário pediátrico, curvas de crescimento da OMS, portal da família, planos e teste grátis.";

const NOT_DONE = [
  "Faturamento de convênios (padrão TISS).",
  "Receituário e atestados com assinatura digital.",
  "Telemedicina.",
  "Controle financeiro e de estoque.",
  "Carteira de vacinação digital.",
];

const FAQ = [
  {
    q: "O que é o PediFlux?",
    a: `${SITE.description} Funciona pelo navegador, no computador ou no celular, e foi pensado para consultórios e clínicas de pediatria.`,
  },
  {
    q: "Para quem o PediFlux é indicado?",
    a: "Para pediatras que atendem em consultório próprio ou em clínica pequena e querem organizar agenda, prontuário e acompanhamento do crescimento sem um sistema pesado. Quem precisa de faturamento de convênios (TISS) ou de receituário com assinatura digital deve avaliar essas necessidades antes de contratar.",
  },
  {
    q: "O PediFlux calcula as curvas de crescimento da OMS?",
    a: "Sim. Para peso, estatura, perímetro cefálico e IMC, calcula percentil e escore Z a cada medida registrada, usando os Padrões de Crescimento da OMS de 0 a 5 anos e a Referência da OMS de 2007 de 5 a 19 anos. Para prematuros, corrige a idade na curva até os 24 meses.",
  },
  {
    q: "Quanto custa o PediFlux?",
    a: `Os planos mensais são Essencial (${brl(PLANS[0].monthly)}), Plus (${brl(PLANS[1].monthly)}) e Pro (${brl(PLANS[2].monthly)}). O pagamento anual sai por 10 vezes o valor mensal, com dois meses grátis. Há ${SITE.trialDays} dias de teste grátis com todos os recursos, sem cartão.`,
  },
  {
    q: "O que acontece se eu parar de pagar?",
    a: "A conta passa para o modo somente leitura: você continua vendo seus dados, mas não cria novos registros. Nenhum dado é apagado.",
  },
  {
    q: "Os dados dos pacientes ficam seguros?",
    a: "Os dados de cada consultório ficam isolados dos demais, o acesso exige login individual e os arquivos de exames ficam em armazenamento privado. Para entender suas obrigações como consultório, leia o guia de LGPD no blog.",
  },
  {
    q: "Os pais conseguem acompanhar pelo celular?",
    a: "Nos planos Plus e Pro, sim: o portal da família é acessado por um link exclusivo, sem senha, e mostra as próximas consultas, a curva de crescimento e os exames que o consultório decidir compartilhar.",
  },
];

export const Route = createFileRoute("/sobre")({
  head: () => pageHead({ title: TITLE, description: DESCRIPTION, path: "/sobre" }),
  headers: () => PUBLIC_CACHE,
  component: AboutPage,
});

function AboutPage() {
  const ld = graph(
    ORGANIZATION_LD,
    SOFTWARE_LD,
    breadcrumbLd([
      { name: "PediFlux", path: "/" },
      { name: "Sobre", path: "/sobre" },
    ]),
    faqLd(FAQ),
  );

  return (
    <PublicLayout>
      <JsonLd data={ld} />
      <div className="mx-auto max-w-4xl px-4 pb-6 pt-12 sm:px-6">
        <p className="text-sm font-bold uppercase tracking-wide text-teal">Sobre o PediFlux</p>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight text-navy sm:text-5xl sm:leading-[1.1]">
          O sistema de gestão feito só para pediatras
        </h1>
        <p className="mt-5 text-lg leading-8 text-foreground/90">{SITE.description}</p>

        <h2 className="mt-14 text-2xl font-extrabold text-navy">O que o PediFlux faz</h2>
        <ul className="mt-5 grid gap-3">
          {PRODUCT_FACTS.map((f) => (
            <li key={f} className="flex items-start gap-3 text-[17px] leading-8 text-foreground/90">
              <Check className="mt-2 h-4 w-4 shrink-0 text-success" />
              {f}
            </li>
          ))}
        </ul>

        <h2 className="mt-14 text-2xl font-extrabold text-navy">O que o PediFlux não faz hoje</h2>
        <p className="mt-3 text-[17px] leading-8 text-foreground/90">
          Preferimos ser claros. O foco é a rotina do consultório pediátrico, e por isso estes
          recursos não fazem parte do produto no momento:
        </p>
        <ul className="mt-4 grid gap-2.5">
          {NOT_DONE.map((f) => (
            <li key={f} className="flex items-start gap-3 text-[17px] leading-8 text-foreground/90">
              <X className="mt-2 h-4 w-4 shrink-0 text-muted-foreground" />
              {f}
            </li>
          ))}
        </ul>

        <h2 className="mt-14 text-2xl font-extrabold text-navy">Planos</h2>
        <p className="mt-3 text-[17px] leading-8 text-foreground/90">
          Teste grátis por {SITE.trialDays} dias, com todos os recursos e sem cartão. O plano anual
          custa 10 vezes o mensal.
        </p>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {PLANS.map((p) => (
            <section key={p.name} className="card-surface p-6">
              <h3 className="text-xl font-extrabold text-navy">{p.name}</h3>
              <p className="mt-3 text-3xl font-extrabold text-navy">
                {brl(p.monthly)}
                <span className="ml-1 text-sm font-semibold text-muted-foreground">/mês</span>
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                ou {brl(p.yearly)} por ano · {p.storage} de armazenamento
              </p>
              <p className="mt-4 text-sm leading-relaxed text-foreground/85">{p.text}</p>
            </section>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Veja os detalhes e assine em{" "}
          <a className="font-semibold text-teal hover:underline" href="/planos">
            pediflux.com/planos
          </a>
          .
        </p>

        <h2 className="mt-14 text-2xl font-extrabold text-navy">Perguntas frequentes</h2>
        <div className="mt-2">
          {FAQ.map((f) => (
            <div key={f.q} className="mt-6">
              <h3 className="text-lg font-bold text-navy">{f.q}</h3>
              <p className="mt-2 text-[17px] leading-8 text-foreground/90">{f.a}</p>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <TrialBanner
            title="Veja se encaixa no seu consultório"
            text="Teste por 7 dias com consultas reais, sem cartão. Se fizer sentido, escolha o plano. Se não, nada fica pendente."
          />
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          Leia também nosso{" "}
          <a className="font-semibold text-teal hover:underline" href="/blog">
            blog com 50 guias de gestão para pediatras
          </a>
          .
        </p>
      </div>
    </PublicLayout>
  );
}
