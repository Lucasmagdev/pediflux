import { s, so, type Post } from "../types";

export const agenda: Post[] = [
  {
    slug: "como-reduzir-faltas-consulta-pediatrica",
    title: "Como reduzir faltas em consultas pediátricas",
    description:
      "Lembrete certo, confirmação simples e remarcação fácil: 6 práticas para reduzir faltas na agenda do consultório pediátrico sem criar conflito com as famílias.",
    category: "agenda",
    keywords: [
      "reduzir faltas consulta",
      "no-show consultório",
      "faltas pediatria",
      "lembrete de consulta",
    ],
    intro:
      "Falta de paciente custa tempo, dinheiro e uma criança que ficou sem acompanhamento. A boa notícia é que a maioria das faltas tem causas simples e dá para prevenir com poucos ajustes.",
    sections: [
      s("Por que as famílias faltam", [
        "Na prática, raramente é descaso. A família esqueceu, o horário mudou no trabalho, a criança melhorou e a consulta pareceu desnecessária, ou foi difícil avisar que não ia conseguir. Cada motivo pede uma resposta diferente.",
      ]),
      so(
        "Seis práticas que funcionam",
        ["Combine o que fizer sentido para o seu perfil de pacientes:"],
        [
          "**Lembrete um dia antes**, com nome da criança, dia, hora e endereço.",
          '**Confirmação por resposta simples**, como "responda 1 para confirmar ou 2 para remarcar".',
          "**Remarcação sem atrito:** quem é fácil de achar e remarcar não precisa faltar.",
          "**Explicar o valor do retorno:** dizer por que a puericultura importa ajuda a família a priorizar.",
          "**Horários que cabem na rotina das famílias:** observe quais horários concentram faltas.",
          "**Política de faltas comunicada de antemão**, sem surpresa na hora.",
        ],
      ),
      s("Cuidado com o tom das mensagens", [
        'Mensagens secas ou ameaçadoras afastam a família. O tom ideal é o de quem se importa: "Estamos esperando o Pedro amanhã, às 15h. Se precisar remarcar, é só responder aqui." Modelos prontos em [lembrete de consulta no WhatsApp](/blog/lembrete-de-consulta-whatsapp-modelos).',
      ]),
      s("Meça para saber se está funcionando", [
        "Calcule a taxa de faltas antes e depois de mudar a rotina de lembretes. Sem medir, você não sabe qual mudança fez diferença. Veja [7 indicadores simples](/blog/indicadores-consultorio-pediatrico).",
      ]),
    ],
    faq: [
      {
        q: "Qual é a melhor hora para enviar o lembrete?",
        a: "Um dia antes costuma funcionar bem, porque dá tempo de a família remarcar e de você reaproveitar o horário. Alguns consultórios acrescentam um aviso no mesmo dia, de manhã.",
      },
      {
        q: "Devo cobrar quando o paciente falta?",
        a: "É uma decisão do consultório. Se adotar uma política, comunique de forma clara antes da consulta e aplique com bom senso. Para muitas famílias, o lembrete bem feito já resolve a maior parte do problema.",
      },
    ],
    cta: 'O PediFlux traz mensagens prontas de lembrete com o nome da família e da criança, e a agenda marca o status "faltou" para você acompanhar.',
    related: ["lembrete-de-consulta-whatsapp-modelos", "confirmacao-de-consulta-pediatrica"],
  },
  {
    slug: "agenda-online-pediatria-como-funciona",
    title: "Agenda online para pediatria: como funciona na prática",
    description:
      "Entenda como funciona uma agenda online para consultório pediátrico: horários livres, pedidos de agendamento, confirmação e o que a família enxerga.",
    category: "agenda",
    keywords: [
      "agenda online pediatria",
      "agendamento online consultório",
      "agenda pediatra",
      "marcar consulta pediatra online",
    ],
    intro:
      "Agenda online não é só uma planilha na nuvem. É um fluxo que conecta a família, o horário livre e a sua confirmação, sem ninguém precisar ligar.",
    sections: [
      s("O que a agenda online faz", [
        "Mostra para a família apenas os horários realmente livres, evita marcar dois pacientes no mesmo horário e deixa o consultório decidir o que aprovar. Tudo isso funciona fora do expediente, inclusive de madrugada, quando muitas mães e pais finalmente têm tempo de marcar.",
      ]),
      s("O caminho do pedido", [
        "A família escolhe dia e horário, informa o responsável, o telefone, o nome e a data de nascimento da criança e o motivo da consulta. O pedido chega ao consultório, que confirma, sugere outro horário ou recusa. A família é avisada pelo canal combinado, geralmente o WhatsApp.",
        "Esse passo de confirmação é importante: protege você de agendamentos que não cabem na sua rotina, como um horário que você reservou para outro compromisso.",
      ]),
      s("O que precisa estar bem configurado", [
        "O sistema só mostra horários livres se conhecer seus dias e horas de atendimento, a duração da consulta e os bloqueios (almoço, plantões, congressos). Quanto melhor essa configuração inicial, menos ajustes você faz depois. Detalhes em [bloqueio de horários](/blog/bloqueio-de-horarios-agenda-medica).",
      ]),
      s("Para quem funciona melhor", [
        "Consultórios que atendem sozinhos ou com pouca equipe sentem o efeito mais rápido, porque ganham tempo de recepção. Em qualquer caso, mantenha um canal humano para quem prefere ligar ou não tem facilidade com o celular. Mais em [link de agendamento](/blog/link-de-agendamento-para-consultorio).",
      ]),
    ],
    faq: [
      {
        q: "A agenda online substitui a secretária?",
        a: "Reduz muito o trabalho repetitivo, mas não substitui o acolhimento humano. Muitos consultórios usam as duas coisas: a agenda online para o rotineiro e a pessoa para casos que exigem conversa.",
      },
      {
        q: "O paciente pode marcar qualquer horário?",
        a: "Não. Só aparecem os horários livres dentro do seu expediente e você ainda confirma cada pedido antes de ele virar consulta.",
      },
    ],
    cta: "O PediFlux tem link público de agendamento: a família escolhe um horário livre e o pedido chega ao seu painel para confirmação.",
    related: ["link-de-agendamento-para-consultorio", "consultorio-pediatrico-sem-secretaria"],
  },
  {
    slug: "encaixe-de-consultas-pediatria",
    title: "Encaixes e urgências: como não bagunçar a agenda",
    description:
      "Criança com febre aparece sem hora marcada. Veja como organizar encaixes e urgências na agenda do consultório pediátrico sem atrasar todo o dia.",
    category: "agenda",
    keywords: ["encaixe de consulta", "urgência pediátrica consultório", "agenda pediatra encaixe"],
    intro:
      "Pediatria tem imprevistos. Criança piora de repente e a família precisa de uma consulta hoje. Sem um jeito de lidar com encaixes, o dia todo atrasa.",
    sections: [
      s("Defina uma regra antes de precisar dela", [
        "Decida quantos encaixes você aceita por turno e em quais horários. Sem regra, cada pedido vira uma negociação, e quem pede com mais insistência leva o horário.",
      ]),
      s("Reserve uma folga planejada", [
        "Uma estratégia comum é deixar um horário curto livre no meio de cada turno para encaixes. Se ninguém precisar, você usa para colocar o prontuário em dia. Se alguém precisar, o atraso é absorvido sem afetar o resto da agenda.",
      ]),
      s("Triagem simples por mensagem", [
        "Ao receber um pedido de encaixe, faça poucas perguntas padronizadas: idade, sintomas principais, há quanto tempo. Isso ajuda a decidir se o caso cabe em um encaixe ou precisa de atendimento imediato em outro lugar. Combine uma frase fixa para casos de urgência: a família deve procurar o pronto atendimento.",
        "Veja também [WhatsApp do consultório: limites e boas práticas](/blog/whatsapp-do-consultorio-limites-e-boas-praticas).",
      ]),
      s("Registre o encaixe como encaixe", [
        "Marque o atendimento na agenda de forma que você identifique depois quais consultas foram encaixes. Assim fica fácil avaliar se a folga reservada é suficiente ou se o consultório precisa de ajustes. Combine com [quanto tempo reservar para cada consulta](/blog/quanto-tempo-reservar-consulta-pediatrica).",
      ]),
    ],
    faq: [
      {
        q: "Quantos encaixes por dia são razoáveis?",
        a: "Depende da sua rotina. Comece com um por turno e observe se o dia atrasa. Ajuste conforme a realidade do seu consultório.",
      },
      {
        q: "Como lidar com a família que quer encaixe sempre?",
        a: "Com uma regra clara e gentil: encaixe é para situações novas ou piora, e a puericultura de rotina tem hora marcada. Explicar o porquê costuma resolver.",
      },
    ],
    cta: "No PediFlux você cria um agendamento a qualquer momento, em qualquer horário livre, e acompanha o status de cada paciente na tela do dia.",
    related: ["bloqueio-de-horarios-agenda-medica", "lista-de-espera-consulta-pediatrica"],
  },
  {
    slug: "bloqueio-de-horarios-agenda-medica",
    title: "Bloqueio de horários: almoço, plantão e congressos",
    description:
      "Como bloquear horários na agenda do consultório pediátrico para almoço, plantões, cursos e folgas, sem deixar a família marcar em horário errado.",
    category: "agenda",
    keywords: ["bloqueio de horário agenda médica", "agenda consultório", "folga médico agenda"],
    intro:
      "Se o horário aparece livre, alguém vai marcar. Bloquear o que não está disponível é o jeito mais simples de evitar desencontros.",
    sections: [
      s(
        "O que costuma precisar de bloqueio",
        ["Alguns bloqueios são recorrentes, outros pontuais:"],
        [
          "Almoço e pausas fixas.",
          "Plantões e atendimento em outros locais.",
          "Congressos, cursos e dias de estudo.",
          "Férias e feriados prolongados.",
          "Compromissos pessoais ou imprevistos de última hora.",
        ],
      ),
      s("Diferença entre horário de atendimento e bloqueio", [
        "O horário de atendimento define quando você normalmente recebe pacientes. O bloqueio é uma exceção pontual dentro desse horário. Manter essa separação evita reconfigurar a agenda inteira toda vez que surge uma folga.",
      ]),
      s("Avise quem já estava marcado", [
        "Bloquear um dia onde já existem consultas exige contato com as famílias. Antes de fechar o dia, liste quem está agendado e ofereça novos horários. Uma mensagem avisando com antecedência é bem recebida; descobrir no dia, não.",
      ]),
      s("Dê um nome ao bloqueio", [
        'Escrever "congresso" ou "plantão" em vez de só "bloqueado" ajuda você e a equipe a entender depois por que o horário estava fechado. Quando se trata de agendamento público, o paciente só precisa ver que não há horário, sem detalhes. Veja [link de agendamento](/blog/link-de-agendamento-para-consultorio).',
      ]),
    ],
    faq: [
      {
        q: "Posso bloquear um dia inteiro de uma vez?",
        a: "Sim, e é o caminho mais prático para férias e feriados. Só lembre de avisar antes quem já tem consulta marcada naquele dia.",
      },
      {
        q: "O bloqueio aparece para os pacientes?",
        a: "Os horários bloqueados simplesmente deixam de aparecer como livres. A família não precisa ver o motivo do bloqueio.",
      },
    ],
    cta: "O PediFlux permite criar bloqueios de horário na agenda com um nome, e os horários bloqueados deixam de aparecer como livres no link de agendamento.",
    related: ["encaixe-de-consultas-pediatria", "agenda-online-pediatria-como-funciona"],
  },
  {
    slug: "lista-de-espera-consulta-pediatrica",
    title: "Lista de espera na pediatria: como organizar",
    description:
      "Cancelamentos acontecem. Veja como montar uma lista de espera simples no consultório pediátrico e reaproveitar horários vagos sem perder o controle da agenda.",
    category: "agenda",
    keywords: [
      "lista de espera consultório",
      "reaproveitar horário vago",
      "cancelamento consulta pediatra",
    ],
    intro:
      "Quando alguém cancela, o horário vago pode virar o atendimento de uma criança que estava esperando. Uma lista de espera simples faz isso acontecer sem estresse.",
    sections: [
      s("O que entra na lista", [
        "Anote só o essencial: nome da criança, responsável, telefone, motivo e a janela de horários que a família aceita. Sem excesso, a lista continua fácil de usar e você consegue chamar rápido quem couber.",
      ]),
      s("Quem tem prioridade", [
        "Defina critérios antes de precisar: primeiro quem está há mais tempo esperando? Primeiro retornos de crianças que precisam de acompanhamento mais próximo? Registrar a regra evita sensação de injustiça.",
      ]),
      s("Como chamar na hora certa", [
        "Quando um horário vaga com pouca antecedência, mande uma mensagem curta oferecendo o horário e dê um tempo curto para a resposta. Se a primeira família não responder, siga para a próxima. Tenha uma mensagem pronta para isso.",
      ]),
      s("Mantenha a lista limpa", [
        "Revise a lista toda semana e remova quem já foi atendido ou desistiu. Uma lista desatualizada gera mensagens desnecessárias e irrita as famílias. Combine com [como reduzir faltas](/blog/como-reduzir-faltas-consulta-pediatrica): quanto menos faltas, menos vagas de última hora.",
      ]),
    ],
    faq: [
      {
        q: "Preciso de um sistema para ter lista de espera?",
        a: "Não. Uma planilha simples ou um caderno funcionam. O que importa é ter um registro único, com data e telefone, e a rotina de olhar a lista quando um horário vagar.",
      },
      {
        q: "Como avisar que o horário foi preenchido?",
        a: "Com uma mensagem curta e educada para as demais famílias, dizendo que o horário já foi ocupado e que você mantém o contato para a próxima vaga.",
      },
    ],
    cta: "Quando um horário vaga, o PediFlux mostra o espaço livre na agenda, e você oferece a quem aguarda com uma mensagem rápida.",
    related: ["encaixe-de-consultas-pediatria", "confirmacao-de-consulta-pediatrica"],
  },
  {
    slug: "confirmacao-de-consulta-pediatrica",
    title: "Confirmação de consulta: como fazer sem perder tempo",
    description:
      "A confirmação de consulta é a forma mais barata de evitar faltas. Veja como fazer de modo simples, com resposta rápida e sem ocupar a recepção.",
    category: "agenda",
    keywords: [
      "confirmação de consulta",
      "confirmar consulta whatsapp",
      "confirmação agenda médica",
    ],
    intro:
      "Confirmar a consulta é um dos hábitos que mais protegem a agenda. O segredo é tornar a resposta tão fácil que a família responda sem pensar.",
    sections: [
      s("Quando confirmar", [
        "Um dia antes é o momento mais comum. Dá tempo de a família remarcar e de você reaproveitar o horário se alguém não puder vir. Consultas marcadas com muita antecedência podem ganhar um segundo aviso mais perto do dia.",
      ]),
      s("Como pedir a confirmação", [
        'Quanto mais curta a resposta, melhor. Peça um número ou uma palavra. Exemplo: "Responda 1 para confirmar ou 2 para remarcar". Evite pedir texto livre, que dá trabalho para quem responde e para quem lê.',
      ]),
      s("O que fazer com quem não responde", [
        "Não responder não significa que vai faltar, mas é um sinal de atenção. Uma segunda mensagem no dia ou uma ligação rápida para os casos que você considerar mais importantes costuma resolver. Defina antes quais casos merecem essa atenção extra.",
      ]),
      s("Registre o resultado na agenda", [
        'Atualizar o status para "confirmado" mostra de relance quem já respondeu e quem ainda precisa de contato. Mais ideias em [lembrete de consulta: modelos](/blog/lembrete-de-consulta-whatsapp-modelos).',
      ]),
    ],
    faq: [
      {
        q: "A confirmação precisa ser manual?",
        a: "Pode ser semiautomática: você usa uma mensagem pronta, personalizada com o nome da criança, e envia com um clique. Isso mantém o toque humano e economiza tempo.",
      },
      {
        q: "O que fazer se a família cancelar em cima da hora?",
        a: "Ofereça uma nova data na mesma conversa e, se possível, ofereça o horário vago para quem está na lista de espera.",
      },
    ],
    cta: 'No PediFlux, o status "confirmado" aparece na agenda e o botão de lembrete já abre o WhatsApp com a mensagem pronta.',
    related: ["como-reduzir-faltas-consulta-pediatrica", "lembrete-de-consulta-whatsapp-modelos"],
  },
  {
    slug: "link-de-agendamento-para-consultorio",
    title: "Link de agendamento: o que colocar e como evitar erros",
    description:
      "Um link público de agendamento economiza tempo, mas precisa de regras claras. Veja o que configurar para evitar horários duplicados e pedidos que não cabem.",
    category: "agenda",
    keywords: ["link de agendamento", "agendamento online médico", "link público consultório"],
    intro:
      "O link de agendamento é a porta de entrada digital do consultório. Bem configurado, ele trabalha por você. Mal configurado, gera mais confusão que o telefone.",
    sections: [
      s("O que a família precisa ver", [
        "O essencial: seu nome, a especialidade, o endereço, os horários livres e um formulário curto. Quanto menos campos, mais famílias terminam o pedido. Peça só o que você realmente usa: nome do responsável, telefone, nome e data de nascimento da criança e o motivo.",
      ]),
      s(
        "Regras que evitam problemas",
        ["Configure o mínimo para o sistema se proteger sozinho:"],
        [
          "Mostrar só horários livres e dentro do seu expediente.",
          "Impedir pedido em horário que já passou ou já foi pedido por outra família.",
          "Limitar quantos pedidos pendentes cada telefone pode ter.",
          "Exigir sua confirmação antes de o pedido virar consulta.",
        ],
      ),
      s("Divulgue no lugar certo", [
        "Coloque o link na bio do Instagram, na assinatura do e-mail, no perfil do Google e na mensagem automática do WhatsApp. Quanto mais fácil de achar, mais pedidos chegam. Veja [Google Meu Negócio para pediatra](/blog/google-meu-negocio-para-pediatra).",
      ]),
      s("Responda rápido", [
        "O pedido pela internet cria uma expectativa de resposta rápida. Combine consigo mesmo um prazo, por exemplo responder até o fim do dia, e deixe isso claro na tela de confirmação para a família.",
      ]),
    ],
    faq: [
      {
        q: "O link permite que o paciente marque sem eu aprovar?",
        a: "Depende do sistema. A prática mais segura é o pedido ficar pendente até o consultório confirmar, para você manter o controle da agenda.",
      },
      {
        q: "Como evito dois pacientes no mesmo horário?",
        a: "Usando um sistema que bloqueie automaticamente o horário assim que o pedido for feito e que desconsidere horários já ocupados ou bloqueados.",
      },
    ],
    cta: "O PediFlux gera o link do seu consultório (pediflux.com/agendar/seu-nome). Ele mostra só horários livres e os pedidos aguardam a sua confirmação.",
    related: ["agenda-online-pediatria-como-funciona", "bloqueio-de-horarios-agenda-medica"],
  },
];
