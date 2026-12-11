/** Fatos públicos do PediFlux. Fonte única para blog, página "Sobre", sitemap e llms.txt. */
export const SITE = {
  url: "https://pediflux.com",
  name: "PediFlux",
  tagline: "Gestão inteligente para sua clínica pediátrica",
  description:
    "PediFlux é um sistema online de gestão para consultórios e clínicas pediátricas: agenda com link de agendamento, prontuário com modelos de puericultura, curvas de crescimento da OMS automáticas, sinais vitais, exames e portal da família.",
  /** Data em que o blog foi publicado (todos os 50 artigos). */
  published: "2026-12-09",
  trialDays: 7,
  logo: "/brand/pediflux-logo.png",
  locale: "pt_BR",
} as const;

export const absUrl = (path: string) => `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;

/**
 * Preços dos planos: FONTE ÚNICA no código. Precisam bater com a tabela billing_plans e com os
 * planos do Mercado Pago (o checkout cobra o que está lá). O anual é 10× o mensal (2 meses de desconto).
 * Ao mudar, atualize também o banco (nova migration) e os planos no Mercado Pago.
 */
export const PRICES = {
  essencial: { month: 47, year: 470 },
  plus: { month: 97, year: 970 },
  pro: { month: 197, year: 1970 },
} as const;

/** Planos publicados. Só inclui o que o app já entrega. */
export const PLANS = [
  {
    name: "Essencial",
    monthly: PRICES.essencial.month,
    yearly: PRICES.essencial.year,
    storage: "5 GB",
    text: "Agenda, link de agendamento, prontuário com modelos de puericultura, curvas de crescimento da OMS, sinais vitais e exames.",
  },
  {
    name: "Plus",
    monthly: PRICES.plus.month,
    yearly: PRICES.plus.year,
    storage: "20 GB",
    text: "Tudo do Essencial, mais o portal da família (consultas, curva de crescimento e exames compartilhados com os pais).",
  },
  {
    name: "Pro",
    monthly: PRICES.pro.month,
    yearly: PRICES.pro.year,
    storage: "100 GB",
    text: "Tudo do Plus, com 100 GB de armazenamento para exames e documentos.",
  },
] as const;

export const brl = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 0 });

/** Preço de entrada, por extenso ("R$ 47"). */
export const PRICE_FROM = brl(PRICES.essencial.month);

/** Resumo factual do produto, reutilizado na página Sobre e no llms.txt. */
export const PRODUCT_FACTS: string[] = [
  "Sistema online (SaaS) feito só para consultórios e clínicas de pediatria, acessado pelo navegador no computador ou no celular.",
  "Agenda com status do atendimento (agendado, confirmado, aguardando, em atendimento, atendido, faltou), bloqueios de horário e link público de agendamento: a família escolhe o horário e o consultório confirma.",
  "Prontuário com modelos prontos de consulta (puericultura, doença aguda, retorno, vacina), registro de medidas e sinais vitais (frequência cardíaca, temperatura, saturação e frequência respiratória).",
  "Curvas de crescimento da OMS calculadas automaticamente: peso, estatura, perímetro cefálico e IMC, com percentil, escore Z e idade corrigida para prematuros. Usa os Padrões de Crescimento da OMS (0 a 5 anos) e a Referência da OMS de 2007 (5 a 19 anos).",
  "Irmãos vinculados pela mesma família (responsável e telefone), com histórico separado para cada criança.",
  "Exames e documentos em PDF ou imagem (até 20 MB por arquivo) guardados em armazenamento privado.",
  "Portal da família, sem senha, por link exclusivo: a família vê consultas, curva de crescimento e exames compartilhados (planos Plus e Pro).",
  "Mensagens prontas de WhatsApp (lembrete de consulta, convite para retorno, aviso de resultado) com o nome da família e da criança.",
  `Teste grátis de ${SITE.trialDays} dias com todos os recursos, sem cartão. Planos a partir de ${PRICE_FROM} por mês (Essencial, Plus e Pro).`,
  "Se a assinatura vence, a conta fica em modo somente leitura: nenhum dado é apagado.",
];
