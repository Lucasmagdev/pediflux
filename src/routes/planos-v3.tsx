import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, ClipboardList, Smartphone } from "lucide-react";
import { Logo } from "@/components/pediflux/Logo";
import { pageHead } from "@/components/public/seo";
import { PRICE_FROM } from "@/content/site";

const PLANS = "/planos-v2#comparar-planos";
const SHOTS = "/media/pediflux-telas";

export const Route = createFileRoute("/planos-v3")({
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
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-teal px-6 py-3 text-center font-bold text-white hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal"
    >
      {label} <ArrowRight size={18} aria-hidden="true" />
    </a>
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
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-14 pt-8 lg:grid-cols-[1fr_1.12fr] lg:pb-20 lg:pt-16">
          <div>
            <p className="text-sm font-bold text-teal">Para consultórios de pediatria</p>
            <h1 className="mt-4 max-w-xl text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
              WhatsApp, papel, planilhas. Em quantos lugares está o histórico da criança?
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-navy/80">
              Quando cada informação fica num lugar, você perde tempo procurando exames, medidas e
              anotações de consultas anteriores. Com o PediFlux, agenda, prontuário e histórico
              clínico ficam juntos.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <PlansLink label={`Ver planos a partir de ${PRICE_FROM}/mês`} />
              <a href="#na-pratica" className="py-2 text-sm font-bold underline underline-offset-4">
                Ver como funciona
              </a>
            </div>
          </div>
          <figure className="min-w-0 rounded-3xl border border-navy/10 bg-white p-3 shadow-xl sm:p-4">
            <img
              src={`${SHOTS}/d-04-paciente-resumo.webp`}
              alt="Ficha de uma criança no PediFlux com resumo clínico, crescimento e sinais vitais"
              width={1600}
              height={1000}
              fetchPriority="high"
              className="w-full rounded-2xl border border-navy/10"
            />
            <figcaption className="px-2 pb-1 pt-3 text-sm font-semibold text-navy/80">
              Ficha da criança no PediFlux
            </figcaption>
          </figure>
        </section>

        <section id="na-pratica" className="scroll-mt-8 bg-white px-5 py-14 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
              No retorno, retome de onde a última consulta parou.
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

        <section className="mx-auto grid max-w-5xl items-center gap-8 px-5 py-14 md:grid-cols-[1fr_auto] sm:py-20">
          <div>
            <p className="text-sm font-bold text-teal">Disponível no Plus e no Pro</p>
            <h2 className="mt-3 max-w-lg text-3xl font-extrabold tracking-tight sm:text-4xl">
              A família também sabe onde encontrar as informações.
            </h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-navy/80">
              Com o <strong>App da Criança</strong>, os responsáveis veem a próxima consulta,
              acompanham o crescimento e acessam os exames que você compartilhar. Basta abrir o link
              no celular.
            </p>
          </div>
          <img
            src={`${SHOTS}/m-01-portal-mae-inicio.webp`}
            alt="App da Criança mostrando a próxima consulta e o botão de confirmar presença"
            width={640}
            height={1386}
            loading="lazy"
            className="mx-auto w-48 rounded-3xl border-4 border-navy bg-white shadow-lg"
          />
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
