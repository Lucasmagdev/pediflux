import { s, type Post } from "../types";

export const crescer: Post[] = [
  {
    slug: "marketing-medico-etico-pediatria",
    title: "Marketing médico ético para pediatras: por onde começar",
    description:
      "Como divulgar o consultório pediátrico respeitando as regras do CFM: o que é permitido, o que evitar e como construir presença com conteúdo útil para as famílias.",
    category: "crescer",
    keywords: [
      "marketing médico ético",
      "publicidade médica CFM",
      "divulgação pediatra",
      "marketing pediatria",
    ],
    intro:
      "O pediatra pode e deve ser encontrado pelas famílias. O que muda em relação a outros negócios é que a publicidade médica tem regras próprias, e respeitá-las é parte da reputação.",
    sections: [
      s("Conheça a regra antes de divulgar", [
        "O Conselho Federal de Medicina regula a publicidade e a propaganda médicas por meio de resolução, com normas sobre promessas de resultado, uso de imagem de pacientes, divulgação de preços e promoções e o modo de se identificar nas peças. A norma é atualizada de tempos em tempos, então confirme a versão vigente no site do CFM e do seu CRM antes de publicar.",
      ]),
      s("Foque em informação útil", [
        "A divulgação mais segura e eficiente é a que ajuda de verdade: explicar para os pais, em linguagem simples, temas da sua prática. Conteúdo educativo gera confiança, e as famílias lembram de quem as ajudou a entender uma situação do dia a dia.",
      ]),
      s(
        "Evite o que costuma dar problema",
        ["Fique atento a:"],
        [
          "Promessas de resultado ou de cura.",
          "Uso de imagem de pacientes sem autorização específica (e cuidado com dados de crianças).",
          "Sensacionalismo e comparações com outros colegas.",
          "Promoções e linguagem de varejo, que as normas costumam restringir.",
        ],
      ),
      s("Construa ativos que ficam", [
        "Um perfil completo no Google, um link de agendamento fácil e um site simples valem mais que posts esporádicos. Veja [Perfil da Empresa no Google](/blog/google-meu-negocio-para-pediatra) e [como captar famílias sem anúncios](/blog/como-captar-pacientes-sem-anuncios-pediatria).",
        "Este texto é informativo e não substitui orientação do seu conselho profissional.",
      ]),
    ],
    faq: [
      {
        q: "Posso postar depoimentos de pacientes?",
        a: "As normas de publicidade médica restringem o uso de depoimentos e de imagens de pacientes. Confira o texto vigente da resolução do CFM antes de qualquer publicação.",
      },
      {
        q: "Posso fazer anúncios pagos?",
        a: "Em geral é possível divulgar, desde que o conteúdo respeite a resolução do CFM. Confirme a versão atual e, em caso de dúvida, consulte seu CRM.",
      },
    ],
    cta: "Um bom ponto de partida técnico é o link de agendamento do PediFlux: ele facilita o caminho entre a família que encontrou você e a consulta marcada.",
    related: ["google-meu-negocio-para-pediatra", "como-captar-pacientes-sem-anuncios-pediatria"],
  },
  {
    slug: "google-meu-negocio-para-pediatra",
    title: "Perfil da Empresa no Google para pediatra: passo a passo",
    description:
      "Como configurar o Perfil da Empresa no Google (antigo Google Meu Negócio) para consultório pediátrico: informações, fotos, link de agendamento e avaliações com ética.",
    category: "crescer",
    keywords: [
      "google meu negócio pediatra",
      "perfil da empresa google médico",
      "google maps consultório",
      "SEO local médico",
    ],
    intro:
      'Quando uma mãe pesquisa "pediatra perto de mim", o primeiro contato com você é o seu perfil no Google. Cuidar dele é uma das ações mais baratas e eficientes que existem.',
    sections: [
      s("Informações completas e corretas", [
        "Preencha nome, categoria (pediatra), endereço, telefone, site, horário de atendimento e descrição. Informação desatualizada é o erro mais comum e o que mais frustra: uma família que vai ao endereço errado dificilmente volta.",
      ]),
      s("Coloque o link de agendamento", [
        "O perfil permite um link de agendamento. Apontar para a página onde a família marca o horário reduz o caminho entre encontrar você e marcar. Veja [link de agendamento](/blog/link-de-agendamento-para-consultorio).",
      ]),
      s("Fotos do consultório", [
        "Mostre o espaço: recepção, sala de atendimento, fachada, como chegar. Fotos ajudam a família a se sentir segura antes da primeira consulta. Evite fotos que identifiquem pacientes.",
      ]),
      s("Avaliações com cuidado ético", [
        "Avaliações influenciam muito na escolha. Você pode convidar famílias satisfeitas a avaliar, sem promessa de vantagem. Ao responder, tenha cuidado extra: não confirme que a pessoa é paciente nem comente detalhes de atendimento, porque isso exigiria expor dados protegidos pelo sigilo. Uma resposta curta e cordial, sem detalhes, é o mais seguro.",
      ]),
      s("Mantenha vivo", [
        "Atualize horários em feriados, responda perguntas e revise o perfil de tempos em tempos. Leia também [marketing médico ético](/blog/marketing-medico-etico-pediatria).",
      ]),
    ],
    faq: [
      {
        q: "O Google Meu Negócio mudou de nome?",
        a: "Sim. Hoje o serviço se chama Perfil da Empresa no Google, mas muitas pessoas ainda o conhecem pelo nome antigo.",
      },
      {
        q: "Posso responder a uma avaliação negativa?",
        a: "Pode, com uma resposta curta e respeitosa, sem citar dados do atendimento nem confirmar que a pessoa é paciente. Convide a pessoa a conversar por um canal privado.",
      },
    ],
    cta: "Use o link de agendamento do PediFlux (pediflux.com/agendar/seu-nome) como o link de agendamento do seu perfil no Google.",
    related: ["marketing-medico-etico-pediatria", "link-de-agendamento-para-consultorio"],
  },
  {
    slug: "como-captar-pacientes-sem-anuncios-pediatria",
    title: "Como atrair famílias para o consultório sem anúncios pagos",
    description:
      "Seis formas éticas e baratas de atrair famílias ao consultório pediátrico: perfil no Google, indicações, conteúdo útil, parcerias sem comissão e boa experiência.",
    category: "crescer",
    keywords: [
      "captar pacientes pediatria",
      "atrair pacientes consultório",
      "indicação de pacientes",
      "consultório sem anúncios",
    ],
    intro:
      "Anúncios pagos funcionam, mas não são o único caminho. Em pediatria, boa parte dos pacientes chega por confiança, e confiança se constrói com consistência.",
    sections: [
      s("1. Perfil no Google bem cuidado", [
        "É onde muitas famílias começam. Informações corretas, fotos do consultório e link de agendamento fazem diferença. Veja [Perfil da Empresa no Google](/blog/google-meu-negocio-para-pediatra).",
      ]),
      s("2. Indicação de quem já é paciente", [
        "A recomendação de outra mãe ou de outro pai é o canal mais forte. Ela nasce do acompanhamento bem feito e da experiência simples. Não é preciso pedir: quando as famílias se sentem cuidadas, indicam sozinhas. Veja [como fidelizar famílias](/blog/como-fidelizar-familias-no-consultorio-pediatrico).",
      ]),
      s("3. Conteúdo útil e honesto", [
        "Um blog ou perfil que explique temas de rotina em linguagem simples atrai famílias que procuram essas respostas. Escreva do jeito que você explicaria na consulta e respeite as normas de publicidade médica.",
      ]),
      s("4. Palestras em escolas e creches", [
        "Conversas sobre temas práticos (rotina, sono, prevenção de acidentes) aproximam você da comunidade, sem abordagem comercial agressiva.",
      ]),
      s("5. Parcerias com outros profissionais, sem comissão", [
        "Fonoaudiólogos, nutricionistas, psicólogos e obstetras costumam atender as mesmas famílias. A troca de indicações baseada na qualidade do trabalho é saudável. Evite qualquer acordo de vantagem financeira por encaminhamento, que a ética profissional não permite.",
      ]),
      s("6. Facilitar o primeiro contato", [
        "Uma família que decide marcar precisa conseguir fazer isso em minutos. Link de agendamento, resposta rápida e endereço claro eliminam atrito. Leia também [marketing médico ético](/blog/marketing-medico-etico-pediatria).",
      ]),
    ],
    faq: [
      {
        q: "Quanto tempo leva para ver resultado sem anúncios?",
        a: "Varia bastante. As ações de base (perfil, indicações, conteúdo) costumam levar meses para amadurecer, mas o efeito tende a durar mais.",
      },
      {
        q: "Posso oferecer desconto a quem indicar?",
        a: "Programas de vantagem por indicação podem esbarrar nas normas de publicidade e de ética médica. Consulte seu CRM antes de adotar qualquer prática do tipo.",
      },
    ],
    cta: "O PediFlux apoia o último passo: um link de agendamento que a família abre no celular e usa em poucos minutos, a qualquer hora.",
    related: [
      "google-meu-negocio-para-pediatra",
      "como-fidelizar-familias-no-consultorio-pediatrico",
    ],
  },
  {
    slug: "ia-na-pediatria-o-que-pode-ajudar-na-gestao",
    title: "IA na pediatria: o que pode ajudar na gestão do consultório",
    description:
      "Onde a inteligência artificial pode ajudar a gestão do consultório pediátrico (mensagens, textos, ideias) e quais cuidados tomar com dados de pacientes e LGPD.",
    category: "crescer",
    keywords: [
      "IA pediatria",
      "inteligência artificial consultório",
      "ChatGPT médico",
      "IA gestão clínica",
    ],
    intro:
      "A inteligência artificial já ajuda em tarefas administrativas do consultório. Usada com cuidado, economiza tempo. Usada sem cuidado, expõe dados de crianças e gera erros.",
    sections: [
      s(
        "Onde ajuda na gestão",
        ["Algumas tarefas em que a IA costuma ser útil, sem envolver dados de pacientes:"],
        [
          "Rascunhos de mensagens e respostas padronizadas.",
          "Ideias e primeiros esboços de textos educativos para as famílias.",
          "Organização de rotinas, checklists e procedimentos internos.",
          "Revisão de texto e melhoria de clareza.",
        ],
      ),
      s("O cuidado central: dados de pacientes", [
        "Não cole em ferramentas públicas informações que identifiquem uma criança ou uma família. Dados de saúde são sensíveis e a LGPD exige cuidado especial. Se quiser usar IA com dados reais, avalie contratos, onde os dados são processados e se existe garantia de que não serão usados para treinar modelos. Veja [LGPD no consultório](/blog/lgpd-consultorio-pediatrico-guia-pratico).",
      ]),
      s("IA não substitui julgamento clínico", [
        "Modelos de linguagem podem errar com muita confiança e inventar informações. Qualquer conteúdo clínico gerado por IA precisa ser conferido por quem tem a responsabilidade técnica. No consultório, a decisão clínica é do pediatra.",
      ]),
      s("Comece pequeno", [
        "Escolha uma tarefa administrativa repetitiva, teste por duas semanas e veja se economizou tempo sem perder qualidade. Só então avance para outras. Para a rotina de mensagens, veja [lembretes de consulta](/blog/lembrete-de-consulta-whatsapp-modelos).",
      ]),
    ],
    faq: [
      {
        q: "Posso usar IA para escrever o prontuário?",
        a: "É uma área que exige muito cuidado com privacidade, precisão e as normas do seu conselho. Qualquer uso com dados reais de pacientes precisa de avaliação jurídica e técnica antes.",
      },
      {
        q: "IA pode responder as mensagens das famílias?",
        a: "Para perguntas administrativas padronizadas, pode ajudar com rascunhos. Para qualquer dúvida clínica, a resposta precisa ser sua.",
      },
    ],
    cta: "O PediFlux não usa IA para decidir nada: as curvas de crescimento são calculadas com os dados oficiais da OMS e a interpretação continua sendo do pediatra.",
    related: ["lgpd-consultorio-pediatrico-guia-pratico", "consultorio-pediatrico-sem-secretaria"],
  },
];
