import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  CalendarCheck,
  Check,
  FileText,
  History,
  LineChart,
  Maximize2,
  Play,
  Smartphone,
  X,
} from "lucide-react";
import { PRICE_FROM } from "@/content/site";
import "./pediflux-sales-v2.css";

const T = "/media/pediflux-telas";
const V = "/media/pediflux-hibrido-v2";

type Shot = { src: string; alt: string; w: number; h: number };
const d = (name: string, alt: string): Shot => ({
  src: `${T}/d-${name}.webp`,
  alt,
  w: 1600,
  h: 1000,
});
const m = (name: string, alt: string): Shot => ({
  src: `${T}/m-${name}.webp`,
  alt,
  w: 640,
  h: 1386,
});

const TOUR = [
  {
    id: "hoje",
    tab: "Hoje",
    icon: CalendarCheck,
    title: "Abra o sistema e saiba como será o seu dia.",
    text: "Consultas do dia, próxima criança, pedidos pendentes e retornos em uma única tela.",
    points: [
      "Próxima consulta com um clique",
      "Resumo do dia: atendidas, confirmadas e pendentes",
      "Calendário da semana ao lado",
    ],
    shot: d("01-hoje-topo", "Tela Hoje do PediFlux com resumo do dia e calendário de consultas"),
  },
  {
    id: "agenda",
    tab: "Agenda",
    icon: CalendarCheck,
    title: "Agenda por dia ou semana, com link para as famílias.",
    text: "Clique num horário livre para agendar, bloqueie horários e envie o seu link de agendamento.",
    points: [
      "Status do atendimento em cada consulta",
      "Bloqueio de horários",
      "Link de agendamento pronto para copiar",
    ],
    shot: d("08-agenda", "Agenda diária do PediFlux com consultas e link de agendamento"),
  },
  {
    id: "paciente",
    tab: "Paciente",
    icon: FileText,
    title: "A ficha da criança inteira em uma tela.",
    text: "Medidas com percentil, sinais vitais, dados de nascimento, consultas e exames. WhatsApp e Portal da família a um clique.",
    points: [
      "Peso, altura, IMC e perímetro cefálico com percentil",
      "Frequência cardíaca, temperatura, saturação e FR",
      "Exames e documentos no histórico",
    ],
    shot: d(
      "04-paciente-resumo",
      "Ficha do paciente com diagnóstico de crescimento e sinais vitais",
    ),
  },
  {
    id: "curvas",
    tab: "Curvas da OMS",
    icon: LineChart,
    title: "Registre a medida. A curva se desenha sozinha.",
    text: "Peso, estatura, perímetro cefálico e IMC nas curvas da OMS, com percentil e escore Z calculados automaticamente.",
    points: [
      "Padrões OMS 0 a 5 anos e Referência 2007 (5 a 19)",
      "Percentil e escore Z automáticos",
      "Histórico de medições lado a lado",
    ],
    shot: d("06-curva-peso", "Curva de peso por idade da OMS com o histórico do paciente"),
  },
  {
    id: "pedidos",
    tab: "Pedidos",
    icon: Smartphone,
    title: "A família pede o horário. Você confirma.",
    text: "Pedidos que chegam pelo seu link público aparecem prontos para confirmar, sugerir outro horário ou recusar.",
    points: [
      "Confirmar com um clique",
      "Sugerir outro horário",
      "Alerta de queda de percentil ao lado",
    ],
    shot: d("03-hoje-pedidos", "Lista de pedidos de agendamento vindos do link público"),
  },
] as const;

const PORTAL = [
  {
    shot: m(
      "01-portal-mae-inicio",
      "Portal da família: próxima consulta e botão de confirmar presença",
    ),
    cap: "Próxima consulta e confirmação de presença",
  },
  {
    shot: m("04-portal-mae-curva", "Portal da família: curva de crescimento da criança"),
    cap: "Curva de crescimento da criança",
  },
  {
    shot: m("05-portal-mae-consultas", "Portal da família: lista de consultas"),
    cap: "Histórico de consultas",
  },
];

function useLightbox() {
  const [shot, setShot] = useState<Shot | null>(null);
  useEffect(() => {
    if (!shot) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setShot(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [shot]);
  const node = shot ? (
    <div
      className="pv-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={shot.alt}
      onClick={() => setShot(null)}
    >
      <button type="button" className="pv-lightbox-close" aria-label="Fechar">
        <X size={22} />
      </button>
      <img src={shot.src} alt={shot.alt} />
    </div>
  ) : null;
  return { open: setShot, node };
}

function Browser({
  shot,
  onZoom,
  eager,
}: {
  shot: Shot;
  onZoom?: (s: Shot) => void;
  eager?: boolean;
}) {
  return (
    <figure className="pv-browser">
      <div className="pv-browser-bar" aria-hidden>
        <span />
        <span />
        <span />
        <b>app.pediflux.com</b>
      </div>
      <button
        type="button"
        className="pv-zoomable"
        onClick={() => onZoom?.(shot)}
        aria-label={`Ampliar: ${shot.alt}`}
      >
        <img
          src={shot.src}
          alt={shot.alt}
          width={shot.w}
          height={shot.h}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
        />
        <span className="pv-zoom-hint" aria-hidden>
          <Maximize2 size={14} /> Ampliar
        </span>
      </button>
    </figure>
  );
}

function Phone({ shot, onZoom }: { shot: Shot; onZoom?: (s: Shot) => void }) {
  return (
    <button
      type="button"
      className="pv-phone"
      onClick={() => onZoom?.(shot)}
      aria-label={`Ampliar: ${shot.alt}`}
    >
      <img src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} loading="lazy" />
    </button>
  );
}

export function PediFluxSalesV2({ clinic = false }: { clinic?: boolean } = {}) {
  const [tab, setTab] = useState(0);
  const lb = useLightbox();
  const video = useRef<HTMLVideoElement>(null);
  const current = TOUR[tab];
  const film = (
    <section id="video" className="pv-video" aria-labelledby="pv-video-title">
      <div className="pv-head">
        <p className="pv-eyebrow">PediFlux por dentro</p>
        <h2 id="pv-video-title">Veja como funciona uma consulta no PediFlux</h2>
        <p>
          {clinic
            ? "Agenda, prontuário e curvas de crescimento em sequência, com legendas."
            : "Veja como a agenda, o prontuário e o histórico clínico funcionam na prática."}
        </p>
      </div>
      <div className="pv-video-frame">
        <video
          ref={video}
          controls
          playsInline
          preload="none"
          width={1920}
          height={1080}
          poster={`${V}/poster.jpg`}
          aria-label="Demonstração do PediFlux"
        >
          <source src={`${V}/web.mp4?v=6f2240b9cc`} type="video/mp4" />
          <track
            kind="captions"
            src={`${V}/legendas.vtt?v=6f2240b9cc`}
            srcLang="pt-BR"
            label="Português (Brasil)"
          />
        </video>
      </div>
      <div className="pv-center">
        <a href="#comparar-planos" className="pv-btn pv-btn-primary">
          Escolher um plano e assinar <ArrowRight size={18} />
        </a>
      </div>
    </section>
  );

  return (
    <div className={clinic ? "pv pv-clinic" : "pv"}>
      {/* 1. HERO: a tela real é a protagonista */}
      <section className="pv-hero" aria-labelledby="pv-title">
        <div className="pv-hero-copy">
          {clinic ? (
            <>
              <p className="pv-eyebrow">Gestão para clínicas pediátricas</p>
              <h1 id="pv-title">
                Mais famílias de volta. <em>Mais receita para a clínica.</em>
              </h1>
              <p className="pv-lead">
                O PediFlux conecta a recepção, o pediatra e a família para facilitar o retorno e
                reduzir horários vagos.
              </p>
              <ul className="pv-benefits">
                <li>
                  <CalendarCheck aria-hidden="true" />
                  <span>
                    <b>Agendamento online.</b> A família solicita um horário pelo link e a recepção
                    controla a agenda.
                  </span>
                </li>
                <li>
                  <FileText aria-hidden="true" />
                  <span>
                    <b>Histórico em um clique.</b> Abra a ficha da criança para consultar
                    atendimentos, exames e curvas de crescimento.
                  </span>
                </li>
                <li>
                  <Smartphone aria-hidden="true" />
                  <span>
                    <b>Portal da Família.</b> Pelo celular, os responsáveis acompanham a evolução da
                    criança e confirmam o retorno nos planos Plus e Pro.
                  </span>
                </li>
              </ul>
              <div className="pv-actions">
                <a href="#comparar-planos" className="pv-btn pv-btn-primary">
                  Assinar a partir de {PRICE_FROM}/mês <ArrowRight size={18} />
                </a>
              </div>
            </>
          ) : (
            <>
              <p className="pv-eyebrow">Sistema para consultório de pediatria</p>
              <h1 id="pv-title">
                Agenda, prontuário e histórico clínico.
              </h1>
              <p className="pv-lead">
                Organize o consultório e consulte o histórico da criança durante o atendimento.
                Com o <strong>App da Criança</strong>, a família acompanha consultas e exames
                compartilhados pelo celular.
              </p>
              <div className="pv-actions">
                <a href="#comparar-planos" className="pv-btn pv-btn-primary">
                  Ver planos a partir de {PRICE_FROM}/mês <ArrowRight size={18} />
                </a>
                <a href="#app-da-crianca" className="pv-btn pv-btn-ghost">
                  Conhecer o App da Criança <ArrowDown size={16} />
                </a>
              </div>
              <ul className="pv-trust">
                <li>
                  <Check size={15} /> Funciona no computador e no celular
                </li>
                <li>
                  <Check size={15} /> Cancele quando quiser
                </li>
              </ul>
            </>
          )}
        </div>
        <div className="pv-hero-visual">
          <Browser shot={TOUR[0].shot} onZoom={lb.open} eager />
          <div className="pv-hero-phone">
            <Phone shot={PORTAL[0].shot} onZoom={lb.open} />
            <span className="pv-tag">{clinic ? "Portal da família" : "App da Criança"}</span>
          </div>
        </div>
      </section>

      {clinic ? (
        film
      ) : (
        <ul className="pv-strip" aria-label="Principais recursos">
          <li>
            <CalendarCheck size={20} />
            <b>Agenda + link</b>
            <span>a família escolhe o horário</span>
          </li>
          <li>
            <FileText size={20} />
            <b>Prontuário pediátrico</b>
            <span>puericultura, aguda, retorno, vacina</span>
          </li>
          <li>
            <History size={20} />
            <b>Histórico clínico</b>
            <span>consultas, exames e evolução da criança</span>
          </li>
          <li>
            <Smartphone size={20} />
            <b>App da Criança</b>
            <span>a família acompanha pelo celular</span>
          </li>
        </ul>
      )}
      {/* 3. Tour por abas: telas reais primeiro */}
      <section id="telas" className="pv-tour" aria-labelledby="pv-tour-title">
        <div className="pv-head">
          <p className="pv-eyebrow">Por dentro do PediFlux</p>
          <h2 id="pv-tour-title">Veja exatamente o que você vai usar amanhã cedo.</h2>
          <p>Telas reais do sistema, com dados de exemplo. Clique para ampliar.</p>
        </div>
        <div className="pv-tabs" role="tablist" aria-label="Telas do sistema">
          {TOUR.map((t, i) => (
            <button
              key={t.id}
              role="tab"
              type="button"
              id={`pv-tab-${t.id}`}
              aria-selected={i === tab}
              aria-controls="pv-tabpanel"
              className={i === tab ? "is-on" : ""}
              onClick={() => setTab(i)}
            >
              <t.icon size={16} /> {t.tab}
            </button>
          ))}
        </div>
        <div
          id="pv-tabpanel"
          role="tabpanel"
          aria-labelledby={`pv-tab-${current.id}`}
          className="pv-tour-panel"
        >
          <div className="pv-tour-shot" key={current.id}>
            <Browser shot={current.shot} onZoom={lb.open} />
          </div>
          <div className="pv-tour-copy">
            <span className="pv-step">
              {String(tab + 1).padStart(2, "0")} / {String(TOUR.length).padStart(2, "0")}
            </span>
            <h3>{current.title}</h3>
            <p>{current.text}</p>
            <ul>
              {current.points.map((p) => (
                <li key={p}>
                  <Check size={16} /> {p}
                </li>
              ))}
            </ul>
            <div className="pv-tour-nav">
              {tab < TOUR.length - 1 ? (
                <button
                  type="button"
                  className="pv-btn pv-btn-ghost"
                  onClick={() => setTab(tab + 1)}
                >
                  Próxima tela: {TOUR[tab + 1].tab} <ArrowRight size={16} />
                </button>
              ) : (
                <a href="#comparar-planos" className="pv-btn pv-btn-primary">
                  Escolher meu plano <ArrowRight size={16} />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Fluxo em 3 passos com telas */}
      <section className="pv-flow" aria-labelledby="pv-flow-title">
        <div className="pv-head">
          <p className="pv-eyebrow">Do pedido à consulta</p>
          <h2 id="pv-flow-title">Menos mensagem no WhatsApp. Mais tempo com a criança.</h2>
        </div>
        <ol className="pv-flow-grid">
          <li>
            <div className="pv-flow-media pv-flow-phone">
              <Phone
                shot={m(
                  "06-link-agendamento",
                  "Link de agendamento: a família escolhe dia e horário",
                )}
                onZoom={lb.open}
              />
            </div>
            <span>1</span>
            <h3>A família escolhe o horário</h3>
            <p>Pelo seu link de agendamento, no celular, sem ligar para o consultório.</p>
          </li>
          <li>
            <div className="pv-flow-media">
              <Browser shot={TOUR[4].shot} onZoom={lb.open} />
            </div>
            <span>2</span>
            <h3>Você confirma com um clique</h3>
            <p>Ou sugere outro horário. A consulta entra direto na agenda.</p>
          </li>
          <li>
            <div className="pv-flow-media">
              <Browser
                shot={d(
                  "05-paciente-diagnostico-imc",
                  "Diagnóstico de crescimento com percentis e sinais vitais",
                )}
                onZoom={lb.open}
              />
            </div>
            <span>3</span>
            <h3>Atende com tudo à vista</h3>
            <p>Medidas com percentil, sinais vitais e histórico na mesma tela.</p>
          </li>
        </ol>
      </section>

      {/* 5. Portal da família (Plus e Pro) */}
      <section
        id={clinic ? undefined : "app-da-crianca"}
        className="pv-portal"
        aria-labelledby="pv-portal-title"
      >
        <div className="pv-portal-copy">
          <p className="pv-eyebrow pv-eyebrow-light">Planos Plus e Pro</p>
          <h2 id="pv-portal-title">
            {clinic
              ? "A família acompanha pelo celular, sem instalar nada."
              : "App da Criança para a família acompanhar pelo celular"}
          </h2>
          <p>
            Por um link exclusivo, a família vê a próxima consulta, confirma presença, acompanha a
            curva de crescimento e baixa os exames que você compartilhar.
            {!clinic && " O acesso é pelo navegador, sem instalação."}
          </p>
          <a href="#comparar-planos" className="pv-btn pv-btn-light">
            Ver plano Plus <ArrowRight size={18} />
          </a>
        </div>
        <div className="pv-portal-phones">
          {PORTAL.map((p) => (
            <figure key={p.shot.src}>
              <Phone shot={p.shot} onZoom={lb.open} />
              <figcaption>{p.cap}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {!clinic && film}

      {!clinic && (
        <div className="pv-sticky" aria-hidden={false}>
          <div>
            <small>Planos a partir de</small>
            <b>{PRICE_FROM}/mês</b>
          </div>
          <a href="#comparar-planos" className="pv-btn pv-btn-primary">
            Ver planos
          </a>
          <a href="#video" className="pv-sticky-play" aria-label="Ver vídeo">
            <Play size={16} fill="currentColor" />
          </a>
        </div>
      )}
      {lb.node}
    </div>
  );
}
