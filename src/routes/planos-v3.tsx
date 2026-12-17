import { createFileRoute, redirect } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, Check, ClipboardList, Smartphone } from "lucide-react";
import { Logo } from "@/components/pediflux/Logo";
import { pageHead } from "@/components/public/seo";
import { PRICE_FROM } from "@/content/site";

const PLANS = "/planos-v2#comparar-planos";
const SHOTS = "/media/pediflux-telas";

export const Route = createFileRoute("/planos-v3")({
  beforeLoad: ({ location }) => {
    const url = new URL(location.href, "https://pediflux.com");
    const params = url.searchParams;
    if (params.get("utm_source")?.trim().toLowerCase() !== "openbot") return;

    for (const key of [...params.keys()]) {
      if (key.startsWith("utm_")) params.delete(key);
    }

    throw redirect({ href: `/planos-v3${url.search}${url.hash}`, replace: true });
  },
  head: () =>
    pageHead({
      title: "Do histórico espalhado ao prontuário organizado | PediFlux",
      description:
        "Organize agenda, prontuário e histórico clínico da criança em um só lugar com o PediFlux.",
      path: "/planos-v3",
      noindex: true,
    }),
  component: OrganizedCarePage,
});

const moments = [
  {
    icon: CalendarDays,
    title: "Antes da consulta",
    text: "Veja os atendimentos do dia e abra a ficha da próxima criança pela agenda.",
  },
  {
    icon: ClipboardList,
    title: "Durante o atendimento",
    text: "Consulte as visitas anteriores, as medidas e os exames na ficha da criança. Registre o atendimento no prontuário.",
  },
  {
    icon: Smartphone,
    title: "Entre as consultas",
    text: "Com o App da Criança, a família confirma presença e acompanha consultas e exames compartilhados pelo celular.",
  },
];

function PlansLink({ label = "Ver planos" }: { label?: string }) {
  return (
    <a
      href={PLANS}
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#08736f] px-6 py-3 text-center font-bold text-white hover:bg-[#09615e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal"
    >
      {label} <ArrowRight size={18} aria-hidden="true" />
    </a>
  );
}

function AppPhone({ className, growth = false }: { className?: string; growth?: boolean }) {
  return (
    <div
      className={`relative rounded-[1.35rem] border border-white/25 bg-navy p-1.5 shadow-xl sm:rounded-[1.9rem] ${className ?? ""}`}
    >
      <img
        src={`${SHOTS}/${growth ? "m-04-portal-mae-curva" : "m-01-portal-mae-inicio"}.webp`}
        alt={
          growth
            ? "Curva de crescimento da criança no app da família"
            : "Tela do App da Criança com a próxima consulta e o botão de confirmar presença"
        }
        width={640}
        height={1386}
        loading={growth ? "lazy" : "eager"}
        className="block w-full rounded-[1rem] bg-white sm:rounded-[1.5rem]"
      />
    </div>
  );
}

function OrganizedCarePage() {
  return (
    <div className="min-h-screen bg-[#f7f6ef] text-navy">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5">
        <a href="/" aria-label="Página inicial do PediFlux">
          <Logo />
        </a>
        <a
          href={PLANS}
          className="shrink-0 rounded-full border border-navy/20 px-4 py-2 text-sm font-bold hover:bg-white"
        >
          Ver planos
        </a>
      </header>

      <main>
        <section className="mx-auto grid max-w-7xl items-center gap-9 px-5 pb-14 pt-8 sm:px-8 lg:grid-cols-[0.95fr_1.1fr] lg:gap-12 lg:pb-20 lg:pt-14">
          <div>
            <p className="text-sm font-bold text-teal">Para consultórios de pediatria</p>
            <h1 className="mt-4 max-w-xl text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
              WhatsApp, papel, planilhas. Em quantos lugares está o histórico da criança?
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-navy/80">
              A família volta e você precisa procurar o último exame, a medida de meses atrás e o
              que ficou combinado na consulta anterior. Com o PediFlux, tudo isso fica na ficha da
              criança, que você abre direto pela agenda.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <PlansLink label={`Ver planos a partir de ${PRICE_FROM}/mês`} />
              <a href="#na-pratica" className="py-2 text-sm font-bold underline underline-offset-4">
                Ver como funciona
              </a>
            </div>
            <p className="mt-4 text-sm font-medium text-navy/75">
              <Check size={16} aria-hidden="true" className="mr-1 inline text-teal" />
              Funciona no navegador, no computador e no celular.
            </p>
          </div>
          <figure className="min-w-0 rounded-3xl bg-[#dcefeb] px-3 pb-4 pt-4 sm:px-6 sm:pt-7">
            <div className="grid grid-cols-[minmax(0,1fr)_36%] items-end pb-1 sm:grid-cols-[minmax(0,1fr)_30%]">
              <div className="col-span-2 col-start-1 row-start-1 self-start rounded-xl border border-navy/10 bg-white p-1.5 shadow-lg sm:rounded-2xl sm:p-2.5">
                <img
                  src={`${SHOTS}/d-04-paciente-resumo.webp`}
                  alt="Ficha de uma criança no PediFlux com resumo clínico, crescimento e sinais vitais"
                  width={1600}
                  height={1000}
                  fetchPriority="high"
                  className="block w-full rounded-lg border border-navy/10 sm:rounded-xl"
                />
              </div>
              <AppPhone className="col-start-2 row-start-1 mr-1 mt-[42%] sm:mr-3" />
            </div>
            <figcaption className="mt-3 flex items-start justify-between gap-3 px-1 text-xs font-semibold text-navy/85 sm:text-sm">
              <span>Prontuário pediátrico</span>
              <a href="#app-da-crianca" className="text-right underline underline-offset-4">
                App da Criança
              </a>
            </figcaption>
          </figure>
        </section>

        <section id="na-pratica" className="scroll-mt-8 bg-white px-5 py-14 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
              Da agenda ao retorno, cada informação na ficha da criança.
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {moments.map(({ icon: Icon, title, text }) => (
                <article key={title} className="rounded-2xl border border-navy/10 bg-[#f7f6ef] p-6">
                  <Icon size={24} aria-hidden="true" className="text-teal" />
                  <h3 className="mt-4 text-xl font-bold">{title}</h3>
                  <p className="mt-2 leading-relaxed text-navy/80">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="app-da-crianca" className="scroll-mt-8 px-5 py-12 sm:px-8 sm:py-16">
          <div className="mx-auto grid max-w-5xl items-center gap-8 rounded-3xl bg-[#dcefeb] p-6 sm:p-10 md:grid-cols-[1fr_minmax(0,14rem)] md:gap-12">
            <div>
              <p className="text-sm font-bold text-teal">App da Criança · Plus e Pro</p>
              <h2 className="mt-3 max-w-lg text-3xl font-extrabold tracking-tight sm:text-4xl">
                A família também sabe onde encontrar as informações.
              </h2>
              <ul className="mt-5 space-y-3 text-navy/85">
                {[
                  "Ver a próxima consulta e confirmar presença.",
                  "Acompanhar o crescimento da criança.",
                  "Acessar os exames que você compartilhar.",
                ].map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2">
                    <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-teal" />
                    {benefit}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-navy/80">Basta abrir o link no celular.</p>
              <div className="mt-6">
                <PlansLink label="Comparar Plus e Pro" />
              </div>
            </div>
            <AppPhone growth className="mx-auto w-44 sm:w-52" />
          </div>
        </section>

        <section className="bg-navy px-5 py-14 text-center text-white">
          <h2 className="mx-auto max-w-xl text-3xl font-extrabold tracking-tight sm:text-4xl">
            Chegue à próxima consulta com o histórico à mão.
          </h2>
          <div className="mt-6">
            <PlansLink label={`Ver planos a partir de ${PRICE_FROM}/mês`} />
          </div>
        </section>
      </main>
    </div>
  );
}
