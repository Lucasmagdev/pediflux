import { s, type Post } from "../types";

export const comunicacao: Post[] = [
  {
    slug: "lembrete-de-consulta-whatsapp-modelos",
    title: "Lembrete de consulta no WhatsApp: 5 modelos prontos",
    description:
      "Cinco modelos de mensagem de lembrete de consulta pediátrica para WhatsApp, com tom acolhedor, para a família confirmar ou remarcar sem esforço.",
    category: "comunicacao",
    keywords: [
      "lembrete de consulta whatsapp",
      "mensagem lembrete consulta",
      "modelo mensagem confirmação consulta",
      "whatsapp pediatra",
    ],
    intro:
      "Uma boa mensagem de lembrete é curta, simpática e facilita a resposta. Aqui estão cinco modelos para adaptar ao seu jeito, usando o nome da criança e do responsável.",
    sections: [
      s("Modelo 1: o clássico", [
        '"Olá, [responsável]! Lembrando da consulta do(a) [criança] amanhã, às [hora], com [médico]. Por favor, confirme respondendo esta mensagem."',
        "Simples e direto. Funciona para a maioria das situações.",
      ]),
      s("Modelo 2: com resposta fácil", [
        '"Oi, [responsável]! Amanhã, às [hora], temos a consulta do(a) [criança]. Responda 1 para confirmar ou 2 para remarcar."',
        "O número facilita a resposta e ajuda na leitura rápida pela equipe.",
      ]),
      s("Modelo 3: no dia da consulta", [
        '"Bom dia, [responsável]! Hoje, às [hora], esperamos o(a) [criança]. Nosso endereço é [endereço]. Qualquer imprevisto, é só avisar por aqui."',
        "Reforça o endereço e abre a porta para quem teve um imprevisto.",
      ]),
      s("Modelo 4: para consultas com preparo", [
        '"Olá, [responsável]! Para a consulta do(a) [criança] amanhã, traga a caderneta de vacinação e os exames recentes, se houver. Até lá!"',
        "Útil quando a consulta pede algum material específico.",
      ]),
      s("Modelo 5: para quem não confirmou", [
        '"Oi, [responsável]! Ainda não recebi a confirmação da consulta de amanhã do(a) [criança]. Consegue nos avisar se vai poder vir? Se precisar remarcar, é só dizer."',
        "Retoma o contato sem cobrar. Mais dicas em [como reduzir faltas](/blog/como-reduzir-faltas-consulta-pediatrica).",
      ]),
      s("Dicas para qualquer modelo", [
        "Chame a família pelo nome, escreva o nome da criança, repita dia e hora e nunca use mensagem genérica sem personalização. Veja também [confirmação de consulta](/blog/confirmacao-de-consulta-pediatrica).",
      ]),
    ],
    faq: [
      {
        q: "Posso mandar o mesmo texto para todo mundo?",
        a: "Pode usar o mesmo modelo, desde que personalize o nome da criança, o dia e a hora. Mensagem sem nome parece impessoal e é mais ignorada.",
      },
      {
        q: "Qual o melhor horário para enviar lembretes?",
        a: "Manhã ou início da tarde costuma funcionar bem. Evite mensagens à noite ou muito cedo.",
      },
    ],
    cta: "O PediFlux traz esses modelos prontos: o botão de lembrete abre o WhatsApp com o nome da família e da criança, o dia e a hora já preenchidos. Você ainda edita o texto.",
    related: ["confirmacao-de-consulta-pediatrica", "mensagem-de-retorno-puericultura-whatsapp"],
  },
  {
    slug: "portal-da-familia-o-que-e-e-vantagens",
    title: "Portal da família: o que é e quais as vantagens",
    description:
      "O portal da família dá aos pais acesso a consultas, curva de crescimento e exames do filho por um link. Entenda como funciona e o que muda para o consultório.",
    category: "comunicacao",
    keywords: [
      "portal da família",
      "portal do paciente pediatria",
      "app para pais",
      "acesso dos pais ao prontuário",
    ],
    intro:
      "Pais e mães querem acesso fácil ao que importa: quando é a próxima consulta, como está o crescimento, onde estão os exames. O portal da família entrega isso sem exigir um aplicativo novo.",
    sections: [
      s("O que a família vê", [
        "Em um portal bem desenhado, a família enxerga as próximas consultas, os resultados das medidas em gráficos de crescimento, os exames e documentos que o consultório compartilhou e um resumo das consultas passadas, com o que você decidir mostrar. Conteúdo detalhado do prontuário, como a anamnese e o exame físico, não precisa aparecer.",
      ]),
      s("Acesso por link, sem senha", [
        "Uma das barreiras ao uso de portais é lembrar de senha. O acesso por link exclusivo da família resolve: basta abrir o link no celular, e o consultório pode revogá-lo a qualquer momento. Para as famílias, pode ser salvo na tela inicial do celular como se fosse um aplicativo.",
      ]),
      s("Todos os filhos num só lugar", [
        "Para quem tem mais de uma criança, ver todos os filhos no mesmo acesso e alternar entre eles evita pedidos repetidos de exames e datas. Veja [como atender irmãos](/blog/como-atender-irmaos-no-mesmo-horario).",
      ]),
      s("O que muda para o consultório", [
        'Menos mensagens do tipo "qual era a data do retorno?" ou "manda o exame de novo". Mais confiança, já que a família enxerga que o acompanhamento é organizado. E o pediatra mantém o controle: decide o que compartilhar e pode desativar o acesso. Veja também [como explicar a curva de crescimento](/blog/como-explicar-curva-de-crescimento-aos-pais).',
      ]),
    ],
    faq: [
      {
        q: "A família precisa instalar algum aplicativo?",
        a: "Não. O acesso é pelo navegador do celular, por um link, e pode ser salvo na tela inicial.",
      },
      {
        q: "Posso escolher o que a família vê?",
        a: "Sim. No PediFlux, por exemplo, cada consulta e cada exame tem um controle de compartilhamento com a família, e o link pode ser revogado a qualquer momento.",
      },
    ],
    cta: "O portal da família é um recurso dos planos Plus e Pro do PediFlux, com acesso por link exclusivo, sem senha e com todos os filhos num só lugar.",
    related: [
      "como-fidelizar-familias-no-consultorio-pediatrico",
      "como-enviar-resultado-de-exames-aos-pais",
    ],
  },
  {
    slug: "como-enviar-resultado-de-exames-aos-pais",
    title: "Como enviar resultado de exames aos pais com segurança",
    description:
      "Boas práticas para enviar resultados de exames aos responsáveis: canal, conferência da criança, aviso padrão e como evitar vazamento de dados no consultório.",
    category: "comunicacao",
    keywords: [
      "enviar resultado de exames",
      "resultado de exame pediatria",
      "compartilhar exames pais",
      "exames whatsapp segurança",
    ],
    intro:
      "Mandar o exame de uma criança é rotina, mas é também um momento de risco: arquivo para o destinatário errado, conversa misturada, dado exposto em grupo.",
    sections: [
      s("Confirme sempre criança e destinatário", [
        "Antes de enviar, confira o nome da criança no documento e o contato do responsável. Em famílias com irmãos, a troca de exames é um erro clássico. Dois segundos de conferência evitam um problema sério de privacidade.",
      ]),
      s("Prefira canais organizados", [
        "Enviar arquivos pelo WhatsApp é prático, mas o histórico fica misturado, não é organizado por paciente e depende do celular de quem recebe. Uma alternativa melhor é guardar o exame na ficha da criança e usar o aplicativo apenas para avisar. Veja [exames e documentos no prontuário digital](/blog/exames-e-documentos-no-prontuario-digital).",
      ]),
      s("Use um aviso padrão", [
        'Uma mensagem simples, sem dados clínicos: "Olá, [responsável]! Os resultados dos exames do(a) [criança] já estão disponíveis. Qualquer dúvida, estamos à disposição." A conversa sobre o que o resultado significa fica para a consulta ou para um contato apropriado.',
      ]),
      s("Quando há algo que exige conversa", [
        "Resultados que merecem explicação não devem ser enviados sem contexto. Ligue ou combine um horário para conversar. Isso evita interpretações erradas e preocupação desnecessária. Leia [LGPD no consultório](/blog/lgpd-consultorio-pediatrico-guia-pratico).",
      ]),
    ],
    faq: [
      {
        q: "Posso enviar o exame direto pelo WhatsApp?",
        a: "Muitos consultórios fazem, com cuidado de conferir destinatário e criança. A boa prática é manter o documento organizado no prontuário e usar a mensagem para avisar ou para enviar um acesso seguro.",
      },
      {
        q: "O que fazer se enviei para a pessoa errada?",
        a: "Peça a exclusão do arquivo, registre o ocorrido e avalie, com apoio jurídico, se é preciso comunicar o incidente aos envolvidos.",
      },
    ],
    cta: "No PediFlux você anexa o exame à criança, marca o que a família pode ver e usa a mensagem pronta de aviso de resultado.",
    related: ["exames-e-documentos-no-prontuario-digital", "portal-da-familia-o-que-e-e-vantagens"],
  },
  {
    slug: "mensagem-de-retorno-puericultura-whatsapp",
    title: "Mensagem de retorno de puericultura: modelos para WhatsApp",
    description:
      "Modelos de mensagem para convidar a família ao retorno de puericultura sem parecer cobrança, com exemplos de tom e dicas para aumentar o número de retornos.",
    category: "comunicacao",
    keywords: [
      "mensagem retorno puericultura",
      "convite retorno consulta",
      "whatsapp retorno pediatra",
      "recall pediatria",
    ],
    intro:
      "Quando a criança está bem, a família não sente urgência de voltar. Um convite simpático, na hora certa, faz a diferença.",
    sections: [
      s("O objetivo da mensagem", [
        "Lembrar a família de que o acompanhamento continua e facilitar o agendamento. O tom é de cuidado, não de cobrança.",
      ]),
      s("Modelo 1: convite simples", [
        '"Olá, [responsável]! Está chegando a hora do retorno do(a) [criança]. Vamos agendar? Responda com o melhor dia e horário."',
      ]),
      s("Modelo 2: com link de agendamento", [
        '"Oi, [responsável]! Já está na época da próxima consulta do(a) [criança]. Escolha o melhor horário por este link: [link]. Qualquer dúvida, estou à disposição."',
        "Quem prefere resolver sozinho agradece, e você economiza mensagens.",
      ]),
      s("Modelo 3: reforçando o valor", [
        '"Olá, [responsável]! O(a) [criança] está crescendo bem e a próxima consulta é uma ótima hora para ver como está o desenvolvimento. Podemos marcar?"',
        "Quando a família enxerga o motivo, volta com mais frequência.",
      ]),
      s("Quando enviar", [
        "Algumas semanas antes do retorno previsto, para dar tempo de agendar. Uma segunda mensagem, mais curta, pode acompanhar quem não respondeu. Veja [puericultura: organizar os retornos](/blog/puericultura-o-que-e-e-como-organizar-retornos) e [lembrete de consulta](/blog/lembrete-de-consulta-whatsapp-modelos).",
      ]),
    ],
    faq: [
      {
        q: "Com quanta antecedência devo convidar para o retorno?",
        a: "Algumas semanas antes do prazo previsto costuma ser suficiente. Assim a família consegue escolher horário sem pressa.",
      },
      {
        q: "O que fazer se a família não responde?",
        a: "Uma segunda mensagem curta, depois de alguns dias, e então respeitar o silêncio. Insistir demais afasta.",
      },
    ],
    cta: "O PediFlux guarda o próximo retorno de cada criança e inclui um modelo de convite de retorno nas configurações, que você edita e usa nas suas mensagens.",
    related: [
      "puericultura-o-que-e-e-como-organizar-retornos",
      "lembrete-de-consulta-whatsapp-modelos",
    ],
  },
  {
    slug: "whatsapp-do-consultorio-limites-e-boas-praticas",
    title: "WhatsApp do consultório: limites e boas práticas",
    description:
      "Como usar o WhatsApp no consultório pediátrico sem perder a vida pessoal: número separado, horários, mensagens automáticas e regras para urgências.",
    category: "comunicacao",
    keywords: [
      "whatsapp consultório médico",
      "whatsapp business médico",
      "boas práticas whatsapp pediatra",
      "limites whatsapp paciente",
    ],
    intro:
      "O WhatsApp aproximou pediatras e famílias, e também trouxe mensagens às onze da noite. Com algumas regras claras, ele ajuda sem consumir o seu dia.",
    sections: [
      s("Use um número do consultório", [
        "Separar o número profissional do pessoal é o primeiro passo. Facilita combinar horários, delegar para uma recepção no futuro e preservar a sua privacidade. O WhatsApp Business oferece perfil comercial, mensagem de ausência e respostas rápidas.",
      ]),
      s("Defina horários e deixe claro", [
        "Informe os horários de resposta no perfil e em uma mensagem automática fora do expediente. A família passa a saber o que esperar e as mensagens deixam de gerar ansiedade em você.",
      ]),
      s("Urgência não é pelo WhatsApp", [
        "Combine uma regra e diga em todas as mensagens automáticas: em caso de urgência, ligue ou procure o pronto atendimento. O aplicativo não é canal de emergência, e deixar isso explícito protege a criança e protege você.",
      ]),
      s("Cuidados éticos e de privacidade", [
        "Evite discutir quadros clínicos detalhados por mensagem e não envie informações sensíveis em grupos. O Conselho Federal de Medicina tem orientações sobre o uso de aplicativos de mensagem na relação com pacientes, e vale consultar a versão vigente. Leia [LGPD no consultório](/blog/lgpd-consultorio-pediatrico-guia-pratico).",
      ]),
      s("Padronize as respostas", [
        "Tenha respostas prontas para as perguntas mais comuns (endereço, valores, como marcar). Isso poupa tempo e dá consistência. Veja [consultório sem secretária](/blog/consultorio-pediatrico-sem-secretaria).",
      ]),
    ],
    faq: [
      {
        q: "Devo responder mensagens fora do horário?",
        a: "Não é obrigatório. Uma mensagem automática explicando quando você responde e o que fazer em urgências costuma ser suficiente.",
      },
      {
        q: "Posso orientar tratamento por WhatsApp?",
        a: "Orientações clínicas por mensagem exigem muita cautela. Consulte as normas do seu conselho profissional e prefira resolver quadros que exigem avaliação em consulta.",
      },
    ],
    cta: "O PediFlux usa links do WhatsApp com mensagens prontas, sem integração complicada: a conversa continua no seu número, e o texto já vem preenchido.",
    related: ["consultorio-pediatrico-sem-secretaria", "lembrete-de-consulta-whatsapp-modelos"],
  },
  {
    slug: "como-fidelizar-familias-no-consultorio-pediatrico",
    title: "Como fidelizar famílias no consultório pediátrico",
    description:
      "Fidelizar na pediatria é cuidar bem do acompanhamento: retorno organizado, comunicação clara, acesso à informação e experiência simples. Veja o que funciona.",
    category: "comunicacao",
    keywords: [
      "fidelizar pacientes pediatria",
      "fidelização consultório",
      "retenção de pacientes",
      "relacionamento com famílias",
    ],
    intro:
      "Fidelizar, na pediatria, não é prender ninguém: é fazer a família sentir que está bem acompanhada. Isso se constrói em pequenos detalhes.",
    sections: [
      s("Acompanhamento sem furo", [
        "A família se sente cuidada quando o pediatra lembra da criança: o retorno chega na hora certa, o exame foi visto, a curva foi comentada. Retorno organizado é a base. Veja [puericultura: organizar os retornos](/blog/puericultura-o-que-e-e-como-organizar-retornos).",
      ]),
      s("Comunicação clara e respeitosa", [
        "Mensagens com o nome da criança, respostas dentro do prazo combinado e tom acolhedor criam uma relação de confiança. O contrário, mensagens frias ou demoradas, gera ruído.",
      ]),
      s("Informação ao alcance", [
        "Famílias valorizam ter à mão o que importa: próxima consulta, gráfico de crescimento, exames. Esse acesso reforça a sensação de organização. Veja [portal da família](/blog/portal-da-familia-o-que-e-e-vantagens).",
      ]),
      s("Experiência simples do começo ao fim", [
        "Marcar fácil, esperar pouco, entender o que foi orientado e sair com a próxima data definida: cada etapa sem atrito soma. Pequenos incômodos acumulados são o que afasta famílias, mais do que grandes problemas.",
      ]),
      s("Pergunte e ouça", [
        'Uma pergunta simples ao final do atendimento, como "ficou alguma dúvida?", e uma pesquisa curta de vez em quando mostram onde melhorar. Dar ouvidos às famílias é o jeito mais barato de evoluir.',
      ]),
    ],
    faq: [
      {
        q: "Fidelizar significa fazer promoções?",
        a: "Não. Na pediatria, fidelização vem de acompanhamento bem feito, comunicação respeitosa e experiência sem atrito. Promoções não substituem isso e podem ser limitadas pelas normas de publicidade médica.",
      },
      {
        q: "Como saber se as famílias estão satisfeitas?",
        a: "Observando retorno, indicações e perguntando diretamente. Poucas perguntas, feitas com sinceridade, trazem muita informação.",
      },
    ],
    cta: "O PediFlux apoia isso com retorno organizado, mensagens prontas e o portal da família para os planos Plus e Pro.",
    related: ["portal-da-familia-o-que-e-e-vantagens", "marketing-medico-etico-pediatria"],
  },
];
