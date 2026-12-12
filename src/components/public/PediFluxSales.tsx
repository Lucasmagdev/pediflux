import { ArrowDown, ArrowUpRight, Check, Play } from "lucide-react";
import { useRef } from "react";
import "./pediflux-sales.css";

const media = "/media/pediflux-hibrido-v2";
const demos = [
  {
    number: "01",
    name: "AGENDA",
    title: "Seu dia começa com uma visão clara.",
    text: "Veja os horários da clínica e organize as consultas. O link de agendamento aproxima o pedido da família da sua agenda.",
    image: "agenda.jpg",
    alt: "Agenda do PediFlux com os horários das consultas",
    points: ["Agenda por dia ou semana", "Link de agendamento para as famílias"],
  },
  {
    number: "02",
    name: "PRONTUÁRIO",
    title: "O histórico acompanha a consulta.",
    text: "Consultas, medições e exames na ficha do paciente. Modelos de puericultura, doença aguda, retorno e vacina ajudam a estruturar o registro.",
    image: "prontuario.jpg",
    alt: "Ficha do paciente com abas de consultas, crescimento e exames",
    points: ["Ficha pensada para a pediatria", "Exames e documentos no histórico"],
  },
  {
    number: "03",
    name: "CRESCIMENTO",
    title: "Uma medição faz parte de uma história.",
    text: "Acompanhe peso, altura e perímetro cefálico nas curvas da OMS. Consulte a evolução ao longo dos atendimentos.",
    image: "crescimento.jpg",
    alt: "Curva de peso por idade no PediFlux",
    points: ["Curvas de crescimento da OMS", "Histórico de medições conectado"],
  },
];

export function PediFluxSales() {
  const video = useRef<HTMLVideoElement>(null);
  const watch = () => {
    video.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    void video.current?.play().catch(() => {
      video.current?.focus();
    });
  };
  return (
    <div className="pf-sales">
      <section className="pf-hero" aria-labelledby="pf-title">
        <div className="pf-hero-copy">
          <div>
            <p className="pf-eyebrow">
              <span /> PEDIFLUX · PARA A ROTINA PEDIÁTRICA
            </p>
            <h1 id="pf-title">
              Da agenda ao crescimento.
              <br />
              <em>O cuidado conectado.</em>
            </h1>
          </div>
          <div className="pf-intro">
            <p>
              O dia da clínica, o histórico do paciente e a evolução da criança em um só sistema.
              Veja como isso funciona na prática.
            </p>
            <div className="pf-actions">
              <a href="#comparar-planos" className="pf-primary">
                Conheça os planos <ArrowUpRight size={19} />
              </a>
              <button type="button" onClick={watch} className="pf-watch">
                <Play size={15} fill="currentColor" /> Ver demonstração
              </button>
            </div>
          </div>
        </div>
        <div className="pf-film-shell">
          <div className="pf-film-heading">
            <span>
              <i /> POR DENTRO DO PEDIFLUX
            </span>
          </div>
          <video
            ref={video}
            controls
            playsInline
            preload="metadata"
            width={1920}
            height={1080}
            poster={`${media}/poster.jpg`}
            aria-label="Conheça o PediFlux: apresentação e demonstração do sistema"
            className="pf-film"
          >
            <source src={`${media}/web.mp4?v=6f2240b9cc`} type="video/mp4" />
            <track
              kind="captions"
              src={`${media}/legendas.vtt?v=6f2240b9cc`}
              srcLang="pt-BR"
              label="Português (Brasil)"
            />
            Seu navegador não reproduz vídeos.{" "}
            <a href={`${media}/web.mp4?v=6f2240b9cc`}>Abra a demonstração do PediFlux.</a>
          </video>
          <div className="pf-film-footer">
            <a href="#produto">
              Explore as telas <ArrowDown size={15} />
            </a>
          </div>
        </div>
      </section>

      <section id="produto" className="pf-product" aria-labelledby="pf-product-title">
        <div className="pf-section-heading">
          <p className="pf-eyebrow">MENOS INFORMAÇÃO ESPALHADA</p>
          <h2 id="pf-product-title">
            Três momentos da rotina.
            <br />
            <span>Uma visão conectada.</span>
          </h2>
        </div>
        <div className="pf-demo-list">
          {demos.map((demo) => (
            <article key={demo.name} className="pf-demo-card">
              <div className="pf-demo-copy">
                <p className="pf-demo-label">
                  <span>{demo.number}</span>
                  {demo.name}
                </p>
                <h3>{demo.title}</h3>
                <p>{demo.text}</p>
                <ul>
                  {demo.points.map((point) => (
                    <li key={point}>
                      <Check size={17} />
                      {point}
                    </li>
                  ))}
                </ul>
                <a
                  href={`${media}/${demo.image}`}
                  target="_blank"
                  rel="noreferrer"
                  className="pf-detail-link"
                >
                  Ver captura ampliada <ArrowUpRight size={16} />
                  <span className="sr-only"> (nova aba)</span>
                </a>
              </div>
              <div className={`pf-demo-image pf-demo-${demo.number}`}>
                <div className="pf-demo-toolbar">
                  <span />
                  <span />
                  <span />
                  <b>PediFlux / {demo.name.toLocaleLowerCase("pt-BR")}</b>
                </div>
                <img
                  src={`${media}/${demo.image}`}
                  alt={demo.alt}
                  loading="lazy"
                  width={demo.number === "03" ? 1546 : demo.number === "01" ? 1090 : 880}
                  height={demo.number === "03" ? 763 : demo.number === "01" ? 806 : 653}
                />
              </div>
            </article>
          ))}
        </div>
        <div className="pf-plan-bridge">
          <p>Qual plano combina com o seu consultório?</p>
          <a href="#comparar-planos">
            Compare os recursos <ArrowDown size={18} />
          </a>
        </div>
      </section>
    </div>
  );
}
