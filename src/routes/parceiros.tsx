import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Check, Handshake, Sparkles } from "lucide-react";
import { PublicLayout, TrialBanner } from "@/components/public/PublicLayout";
import { JsonLd, ORGANIZATION_LD, breadcrumbLd, graph, pageHead } from "@/components/public/seo";
import { PARTNER_GROUPS, PARTNERS, type Partner } from "@/content/partners";
import { absUrl } from "@/content/site";
import { PUBLIC_CACHE } from "@/lib/cache";

const TITLE = "Parceiros PediFlux: projetos que recomendamos";
const DESCRIPTION =
  "Conheça os parceiros do PediFlux: DoctorChatBot, Codexy, Sigma Treinamentos, TrilhaDev e ContaCarro. Chatbot de WhatsApp, sites, cursos, programação e controle do carro.";

export const Route = createFileRoute("/parceiros")({
  head: () => pageHead({ title: TITLE, description: DESCRIPTION, path: "/parceiros" }),
  headers: () => PUBLIC_CACHE,
  component: PartnersPage,
});

function PartnerCard({ p }: { p: Partner }) {
  const strong = `oklch(0.52 0.15 ${p.hue})`;
  const soft = `oklch(0.96 0.035 ${p.hue})`;
  const line = `oklch(0.88 0.06 ${p.hue})`;
  return (
    <article
      id={p.id}
      className="card-surface scroll-mt-24 overflow-hidden transition hover:shadow-lift"
    >
      <div className="grid lg:grid-cols-[280px_1fr]">
        <div
          className="flex flex-col gap-4 p-6 lg:p-7"
          style={{ background: `linear-gradient(160deg, ${soft}, white 120%)` }}
        >
          <span
            aria-hidden="true"
            className="grid h-16 w-16 place-items-center rounded-2xl text-2xl font-extrabold text-white shadow-soft"
            style={{
              background: `linear-gradient(135deg, ${strong}, oklch(0.62 0.14 ${p.hue + 30}))`,
            }}
          >
            {p.initials}
          </span>
          <div>
            <h3 className="text-2xl font-extrabold text-navy">{p.name}</h3>
            <p className="mt-0.5 text-sm font-semibold text-muted-foreground">{p.host}</p>
          </div>
          <p className="text-sm leading-relaxed text-navy/80">{p.tagline}</p>
          <a
            href={p.url}
            target="_blank"
            rel="noopener"
            className="mt-auto inline-flex w-fit items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-bold text-white shadow-soft transition hover:brightness-110"
            style={{ background: strong }}
          >
            {p.cta} <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid gap-5 p-6 lg:p-7">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
              O que faz
            </h4>
            <p className="mt-1.5 text-[15px] leading-7 text-foreground/90">{p.what}</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                Para quem é
              </h4>
              <p className="mt-1.5 text-[15px] leading-7 text-foreground/90">{p.forWho}</p>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                Por que indicamos
              </h4>
              <p className="mt-1.5 text-[15px] leading-7 text-foreground/90">{p.why}</p>
            </div>
          </div>
          <ul className="flex flex-wrap gap-2">
            {p.highlights.map((h) => (
              <li
                key={h}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-navy"
                style={{ background: soft, boxShadow: `inset 0 0 0 1px ${line}` }}
              >
                <Check className="h-3.5 w-3.5" style={{ color: strong }} />
                {h}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

function PartnersPage() {
  const ld = graph(
    ORGANIZATION_LD,
    breadcrumbLd([
      { name: "PediFlux", path: "/" },
      { name: "Parceiros", path: "/parceiros" },
    ]),
    {
      "@type": "CollectionPage",
      name: TITLE,
      description: DESCRIPTION,
      url: absUrl("/parceiros"),
      inLanguage: "pt-BR",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: PARTNERS.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Organization",
            name: p.name,
            url: p.url,
            description: p.tagline,
          },
        })),
      },
    },
  );

  return (
    <PublicLayout>
      <JsonLd data={ld} />
      <section className="relative overflow-hidden bg-gradient-hero text-white">
        <div className="pointer-events-none absolute -right-16 -top-20 h-80 w-80 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-24 left-6 h-72 w-72 rounded-full bg-teal/30 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3.5 py-1.5 text-sm font-bold backdrop-blur-sm">
            <Handshake className="h-4 w-4" /> Parceiros
          </span>
          <h1 className="mt-5 max-w-3xl text-3xl font-extrabold leading-tight !text-white sm:text-5xl">
            Projetos que o PediFlux recomenda
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            Cuidar de um consultório vai além do prontuário. Reunimos cinco parceiros que ajudam no
            atendimento, na presença online, nos estudos e nas contas do dia a dia.
          </p>
          <nav aria-label="Parceiros" className="mt-8 flex flex-wrap gap-2">
            {PARTNERS.map((p) => (
              <a
                key={p.id}
                href={`#${p.id}`}
                className="rounded-full bg-white/12 px-3.5 py-1.5 text-sm font-semibold backdrop-blur-sm transition hover:bg-white/22"
              >
                {p.name}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <p className="flex items-start gap-3 rounded-2xl border border-teal/25 bg-teal/8 p-5 text-sm leading-relaxed text-navy">
          <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
          <span>
            <b>Como funciona a indicação.</b> Cada parceiro é independente e responsável pelos
            próprios produtos, preços e condições. Os textos abaixo resumem o que cada projeto
            informa em seu site, e vale conferir os detalhes diretamente com eles antes de
            contratar.
          </span>
        </p>

        {PARTNER_GROUPS.map((g) => (
          <section key={g.id} className="mt-14">
            <h2 className="text-2xl font-extrabold text-navy">{g.title}</h2>
            <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{g.text}</p>
            <div className="mt-6 grid gap-6">
              {PARTNERS.filter((p) => p.group === g.id).map((p) => (
                <PartnerCard key={p.id} p={p} />
              ))}
            </div>
          </section>
        ))}

        <div className="mt-16">
          <TrialBanner
            title="E o seu consultório, já está organizado?"
            text="Com o PediFlux você cuida da agenda, do prontuário e do crescimento das crianças em um só lugar. Teste grátis, sem cartão."
          />
        </div>
      </div>
    </PublicLayout>
  );
}
