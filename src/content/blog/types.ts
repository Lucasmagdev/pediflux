export type CategoryId =
  | "gestao"
  | "agenda"
  | "prontuario"
  | "crescimento"
  | "legal"
  | "comunicacao"
  | "software"
  | "crescer";

export interface Category {
  id: CategoryId;
  name: string;
  /** Texto da página da categoria (também é meta description). */
  description: string;
}

export const CATEGORIES: Category[] = [
  {
    id: "gestao",
    name: "Gestão do consultório",
    description:
      "Como organizar a rotina, os horários, a equipe e os números de um consultório pediátrico sem complicar.",
  },
  {
    id: "agenda",
    name: "Agenda e faltas",
    description:
      "Agenda online, encaixes, lista de espera e como reduzir faltas em consultas pediátricas.",
  },
  {
    id: "prontuario",
    name: "Prontuário e documentos",
    description:
      "Prontuário eletrônico na pediatria: o que registrar, modelos de consulta, exames, backup e migração do papel.",
  },
  {
    id: "crescimento",
    name: "Crescimento e puericultura",
    description:
      "Curvas de crescimento da OMS, percentil, escore Z, idade corrigida e organização das consultas de puericultura.",
  },
  {
    id: "legal",
    name: "LGPD e legislação",
    description:
      "Guia prático de LGPD, guarda de prontuário e certificação de software para consultórios pediátricos.",
  },
  {
    id: "comunicacao",
    name: "Famílias e WhatsApp",
    description:
      "Mensagens, lembretes, portal da família e boas práticas para se comunicar com pais e responsáveis.",
  },
  {
    id: "software",
    name: "Escolher um sistema",
    description:
      "Critérios, perguntas e passos para escolher e implantar um sistema de gestão para pediatra.",
  },
  {
    id: "crescer",
    name: "Crescer o consultório",
    description:
      "Como ser encontrado, ganhar a confiança das famílias e crescer de forma ética na pediatria.",
  },
];

export const categoryById = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)!;

export interface Section {
  h: string;
  /** Parágrafos. Aceita **negrito** e [texto](/caminho). */
  p: string[];
  ul?: string[];
  ol?: string[];
}

export interface Faq {
  q: string;
  a: string;
}

export interface Post {
  slug: string;
  /** H1 e título da aba. Máximo de 62 caracteres. */
  title: string;
  /** Meta description, entre 100 e 165 caracteres. */
  description: string;
  category: CategoryId;
  keywords: string[];
  intro: string;
  sections: Section[];
  faq: Faq[];
  /** Frase final conectando o tema ao PediFlux (só o que o produto realmente faz). */
  cta: string;
  /** Slugs de artigos relacionados (opcional; completa com a mesma categoria). */
  related?: string[];
}

/** Atalhos para escrever seções de forma compacta. */
export const s = (h: string, p: string[], ul?: string[]): Section => ({
  h,
  p,
  ...(ul ? { ul } : {}),
});
export const so = (h: string, p: string[], ol: string[]): Section => ({ h, p, ol });
