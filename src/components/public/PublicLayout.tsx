import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Logo } from "@/components/pediflux/Logo";
import { Button } from "@/components/ui/button";
import { CATEGORIES } from "@/content/blog/types";
import { SITE } from "@/content/site";

const NAV = [
  { href: "/blog", label: "Blog" },
  { href: "/sobre", label: "Sobre" },
  { href: "/parceiros", label: "Parceiros" },
  { href: "/planos", label: "Planos" },
];

export function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-surface text-foreground">
      <header className="sticky top-0 z-30 border-b border-border/60 bg-surface/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:px-6">
          <a href="/" aria-label="PediFlux, página inicial" className="shrink-0">
            <Logo size="md" />
          </a>
          <nav aria-label="Principal" className="ml-auto flex items-center gap-1 sm:gap-2">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className={`rounded-lg px-2.5 py-2 text-sm font-semibold text-muted-foreground transition hover:bg-card hover:text-navy ${
                  n.href === "/blog" ? "" : "hidden md:inline-block"
                }`}
              >
                {n.label}
              </a>
            ))}
            <Button variant="brand" size="sm" asChild className="ml-1">
              <a href="/?modo=cadastro">Teste grátis</a>
            </Button>
          </nav>
        </div>
      </header>

      <main>{children}</main>

      <footer className="mt-20 bg-navy text-navy-foreground">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1.2fr]">
          <div>
            <p className="text-2xl font-extrabold">
              Pedi<span className="text-teal">Flux</span>
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
              {SITE.tagline}. Agenda, prontuário e curvas de crescimento da OMS para o consultório
              do pediatra.
            </p>
            <Button variant="brand" asChild className="mt-5">
              <a href="/?modo=cadastro">
                Testar {SITE.trialDays} dias grátis <ArrowRight />
              </a>
            </Button>
          </div>

          <nav aria-label="Rodapé: produto">
            <p className="text-sm font-bold uppercase tracking-wide text-white/50">PediFlux</p>
            <ul className="mt-4 grid gap-2.5 text-sm">
              <li>
                <a className="text-white/80 hover:text-white" href="/sobre">
                  Sobre o PediFlux
                </a>
              </li>
              <li>
                <a className="text-white/80 hover:text-white" href="/planos">
                  Planos e preços
                </a>
              </li>
              <li>
                <a className="text-white/80 hover:text-white" href="/parceiros">
                  Parceiros
                </a>
              </li>
              <li>
                <a className="text-white/80 hover:text-white" href="/blog">
                  Blog
                </a>
              </li>
              <li>
                <a className="text-white/80 hover:text-white" href="/">
                  Entrar
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Rodapé: categorias do blog">
            <p className="text-sm font-bold uppercase tracking-wide text-white/50">
              Categorias do blog
            </p>
            <ul className="mt-4 grid gap-2.5 text-sm">
              {CATEGORIES.map((c) => (
                <li key={c.id}>
                  <a className="text-white/80 hover:text-white" href={`/blog/categoria/${c.id}`}>
                    {c.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="border-t border-white/10">
          <p className="mx-auto max-w-6xl px-4 py-5 text-xs leading-relaxed text-white/50 sm:px-6">
            © {SITE.published.slice(0, 4)} PediFlux. Conteúdo informativo sobre gestão de
            consultório, sem caráter de orientação médica, jurídica ou contábil.
          </p>
        </div>
      </footer>
    </div>
  );
}

/** Faixa de chamada para teste grátis, usada no fim de artigos e páginas. */
export function TrialBanner({ title, text }: { title: string; text: string }) {
  return (
    <section className="relative overflow-hidden rounded-[1.75rem] bg-gradient-hero p-7 text-white shadow-lift sm:p-9">
      <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/10" />
      <div className="pointer-events-none absolute -bottom-14 left-1/3 h-40 w-40 rounded-full bg-teal/30 blur-2xl" />
      <div className="relative">
        <h2 className="text-xl font-extrabold !text-white sm:text-2xl">{title}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">{text}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button variant="secondary" asChild>
            <a href="/?modo=cadastro">
              Testar {SITE.trialDays} dias grátis <ArrowRight />
            </a>
          </Button>
          <Button variant="ghost" asChild className="text-white hover:bg-white/10 hover:text-white">
            <a href="/planos">Ver planos</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
