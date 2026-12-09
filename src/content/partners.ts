export type PartnerGroup = "consultorio" | "voce";

export interface Partner {
  id: string;
  name: string;
  url: string;
  /** Endereço exibido (sem https://). */
  host: string;
  initials: string;
  /** Matiz (0–360) usada na cor do cartão. */
  hue: number;
  group: PartnerGroup;
  tagline: string;
  /** O que a empresa faz, com base no que o próprio site informa. */
  what: string;
  forWho: string;
  /** Por que o PediFlux indica. */
  why: string;
  highlights: string[];
  cta: string;
}

export const PARTNER_GROUPS: { id: PartnerGroup; title: string; text: string }[] = [
  {
    id: "consultorio",
    title: "Para o seu consultório",
    text: "Projetos que tocam a rotina do consultório: atendimento, agendamento, site e sistemas.",
  },
  {
    id: "voce",
    title: "Para você e sua equipe",
    text: "Projetos para aprender, organizar números e cuidar do que está fora do consultório.",
  },
];

export const PARTNERS: Partner[] = [
  {
    id: "doctorchatbot",
    name: "DoctorChatBot",
    url: "https://doctorchatbot.com.br/",
    host: "doctorchatbot.com.br",
    initials: "DC",
    hue: 155,
    group: "consultorio",
    tagline: "Chatbot de WhatsApp para clínicas: a agenda no piloto automático.",
    what: "Um chatbot que atende pelo WhatsApp da clínica. O paciente agenda em poucos toques, o bot confirma na hora e envia lembretes antes da consulta. Tem painel para aprovar agendamentos e, nos planos maiores, integração com Google Calendar e outros sistemas de gestão.",
    forWho:
      "Médicos solo e clínicas que recebem muitos pedidos de agendamento pelo WhatsApp e querem sair do vai e volta de mensagens.",
    why: "Complementa o PediFlux: enquanto o PediFlux organiza agenda, prontuário e curvas de crescimento, o DoctorChatBot cuida da conversa de marcação no WhatsApp.",
    highlights: [
      "Agendamento automático 24 horas, pelo WhatsApp",
      "Confirmação e lembretes antes da consulta",
      "Painel de aprovação e histórico de conversas",
      "Integrações com agenda e sistemas de gestão",
    ],
    cta: "Conhecer o DoctorChatBot",
  },
  {
    id: "codexy",
    name: "Codexy",
    url: "https://codexy.com.br/",
    host: "codexy.com.br",
    initials: "CX",
    hue: 262,
    group: "consultorio",
    tagline: "Sites, apps, chatbots de WhatsApp e sistemas sob medida.",
    what: "Empresa de tecnologia que desenvolve sites institucionais, landing pages, lojas virtuais, aplicativos para iOS e Android, automações e chatbots, além de sistemas sob medida, como agendamento, CRM e estoque. Também oferece consultoria, suporte, hospedagem e treinamentos.",
    forWho:
      "Empresas e consultórios que precisam de um site profissional, de um aplicativo ou de um sistema que não existe pronto no mercado.",
    why: "Quem tem consultório precisa de presença na internet. O PediFlux resolve agenda e prontuário, e a Codexy pode cuidar do site, das automações e do que for específico do seu negócio.",
    highlights: [
      "Sites, landing pages e lojas virtuais",
      "Aplicativos para iOS e Android",
      "Chatbots e automações de atendimento",
      "Sistemas sob medida, com suporte e hospedagem",
    ],
    cta: "Conhecer a Codexy",
  },
  {
    id: "sigma",
    name: "Sigma Treinamentos",
    url: "https://sigmatreinamentos.com.br/",
    host: "sigmatreinamentos.com.br",
    initials: "Σ",
    hue: 222,
    group: "voce",
    tagline: "Cursos práticos de Excel, Power BI, Python, SQL e IA.",
    what: "Escola online com trilhas práticas de Excel, Power BI, Python, SQL, inteligência artificial, engenharia e gestão. Está no ar desde 2014 e, segundo a própria escola, já formou mais de 75 mil alunos. Há cursos avulsos, formações e uma assinatura com mais de 30 cursos, com certificado ao final de cada um e garantia de 30 dias.",
    forWho:
      "Profissionais que querem dominar planilhas, dados e automação, incluindo quem cuida da gestão de um consultório ou de uma clínica.",
    why: "Acompanhar os números do consultório (faltas, retornos, ocupação da agenda) fica muito mais fácil com um bom domínio de planilhas e de análise de dados.",
    highlights: [
      "Excel, Power BI, Python e SQL",
      "Cursos e trilhas com certificado",
      "Acesso pelo celular, tablet e computador",
      "Garantia de 30 dias",
    ],
    cta: "Conhecer a Sigma",
  },
  {
    id: "trilhadev",
    name: "TrilhaDev",
    url: "https://trilhadev.app.br/",
    host: "trilhadev.app.br",
    initials: "TD",
    hue: 28,
    group: "voce",
    tagline: "Aprenda a programar de verdade, em uma trilha gamificada.",
    what: "Trilha gamificada para aprender programação do zero aos fundamentos técnicos, com 119 lições em 12 fases: lógica, estruturas de dados, SQL, testes, arquitetura, APIs, Git e React. Usa XP, sequência diária e conquistas, e a proposta é aprender sem depender de IA. Está em acesso antecipado e é gratuito.",
    forWho:
      "Quem quer começar na programação, estudantes e jovens interessados em tecnologia e profissionais de outras áreas curiosos por como o software funciona.",
    why: "Não é um projeto de saúde, e indicamos pelo que ele é: um jeito gratuito e bem organizado de aprender a programar. Pode ser uma boa dica para filhos adolescentes, estagiários ou colegas curiosos por tecnologia.",
    highlights: [
      "119 lições em 12 fases",
      "Do raciocínio lógico ao React",
      "Gamificação com XP e sequência diária",
      "100% gratuito (acesso antecipado)",
    ],
    cta: "Conhecer a TrilhaDev",
  },
  {
    id: "contacarro",
    name: "ContaCarro",
    url: "https://contacarro.com/",
    host: "contacarro.com",
    initials: "CC",
    hue: 195,
    group: "voce",
    tagline: "Seu carro na conta: todos os gastos num só painel.",
    what: "Aplicativo para registrar abastecimentos, manutenção, documentos e multas do carro, com o preço por litro, o consumo em quilômetros por litro e o custo por quilômetro calculados automaticamente. Funciona no celular e no navegador, com sincronização, e tem um plano gratuito para o essencial, sem prazo.",
    forWho:
      "Quem tem carro e quer saber, de verdade, quanto ele custa por mês, incluindo profissionais que se deslocam entre consultório, plantões e visitas.",
    why: "Para o profissional autônomo, o carro é uma parte relevante do custo de trabalhar. Entender esse número ajuda a decidir com mais segurança.",
    highlights: [
      "Gastos do carro num só lugar",
      "Preço por litro, consumo e custo por km automáticos",
      "Controle de documentos e multas",
      "Plano gratuito para o essencial",
    ],
    cta: "Conhecer o ContaCarro",
  },
];
