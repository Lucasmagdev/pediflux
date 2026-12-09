import { s, so, type Post } from "../types";

export const gestao: Post[] = [
  {
    slug: "como-abrir-consultorio-pediatrico",
    title: "Como abrir um consultório pediátrico: checklist completo",
    description:
      "Checklist para abrir um consultório pediátrico: regularização, estrutura, agenda, prontuário e sistema. Organize cada etapa antes de atender o primeiro paciente.",
    category: "gestao",
    keywords: [
      "abrir consultório pediátrico",
      "consultório de pediatria",
      "montar consultório médico",
      "checklist consultório",
    ],
    intro:
      "Abrir o próprio consultório é empolgante e cheio de pequenas decisões. Este checklist junta o que costuma ficar para a última hora, na ordem em que vale resolver.",
    sections: [
      s("Comece pela regularização", [
        "Antes de comprar qualquer coisa, confirme com o seu CRM, com a prefeitura e com a vigilância sanitária da cidade o que é exigido para funcionar. Alvará, licença sanitária e a forma de atuar (pessoa física ou jurídica) mudam de município para município.",
        "Vale conversar com um contador logo no início. Ele ajuda a escolher o enquadramento e evita retrabalho depois que o consultório já está recebendo pacientes.",
      ]),
      s("Defina o modelo de atendimento", [
        "Particular, convênios ou os dois? A decisão muda sua agenda, sua rotina de cobrança e o sistema que você precisa. Quem aceita convênio lida com guias e faturamento, o que pesa na rotina de um consultório pequeno.",
        "Para quem está começando, muitos pediatras preferem o atendimento particular no primeiro ano e só depois avaliam convênios, quando já conhecem o fluxo de pacientes.",
      ]),
      s(
        "Monte a estrutura mínima",
        [
          "Pediatria pede alguns itens específicos além do básico de qualquer consultório. Faça uma lista e confira antes de abrir:",
        ],
        [
          "Balança pediátrica e régua antropométrica (infantômetro e estadiômetro).",
          "Fita para medir o perímetro cefálico.",
          "Termômetro, oxímetro e otoscópio.",
          "Espaço de espera que acomode família, carrinho e irmãos.",
          "Pia ou álcool em gel ao alcance, e um lugar seguro para guardar materiais longe das crianças.",
        ],
      ),
      s("Decida agenda, prontuário e sistema desde o início", [
        "Começar no papel e migrar depois dá trabalho. Se você já nasce digital, o histórico de cada criança fica organizado desde a primeira consulta. Veja o que um prontuário pediátrico precisa ter em [prontuário eletrônico na pediatria](/blog/prontuario-eletronico-pediatria-o-que-deve-ter).",
        "A agenda também merece planejamento: quanto tempo reservar para cada tipo de consulta e como a família vai marcar. Detalhes em [quanto tempo reservar para cada consulta](/blog/quanto-tempo-reservar-consulta-pediatrica).",
      ]),
      s("Planeje os primeiros 30 dias", [
        "Combine com a equipe quem atende o telefone e o WhatsApp, como é a confirmação de consulta e o que acontece quando alguém falta. Teste a agenda com consultas de mentira e confira se os textos que as famílias recebem estão claros.",
        "Anote o que deu errado nas primeiras semanas. Esses ajustes pequenos definem a qualidade do atendimento pelos próximos anos.",
      ]),
    ],
    faq: [
      {
        q: "Preciso de secretária para abrir o consultório?",
        a: "Não necessariamente. Muitos consultórios começam sem secretária, usando agenda online, link de agendamento e mensagens prontas. A conta é simples: se o volume de contatos começa a interromper as consultas, está na hora de contratar.",
      },
      {
        q: "Quanto tempo leva para abrir um consultório?",
        a: "Depende do município e da documentação exigida. O prazo costuma ser definido pela licença sanitária e pelo alvará, então vale consultar a prefeitura local antes de fixar uma data de abertura.",
      },
    ],
    cta: "O PediFlux já traz agenda, prontuário e curvas de crescimento prontos, então você abre o consultório digital desde o primeiro dia.",
    related: ["rotina-consultorio-pediatrico-organizada", "consultorio-pediatrico-sem-secretaria"],
  },
  {
    slug: "rotina-consultorio-pediatrico-organizada",
    title: "Rotina de um consultório pediátrico bem organizado",
    description:
      "Do primeiro paciente ao fechamento do dia: veja como organizar a rotina do consultório pediátrico com horários, status de atendimento e revisões semanais.",
    category: "gestao",
    keywords: [
      "rotina consultório pediátrico",
      "organização consultório",
      "gestão consultório médico",
    ],
    intro:
      "Um consultório organizado não depende de memória nem de sorte. Depende de uma rotina curta, repetida todo dia, que cabe em poucos minutos.",
    sections: [
      s("Antes de abrir: cinco minutos que evitam o dia inteiro de correria", [
        "Olhe a agenda do dia, confira se há pedidos de agendamento pendentes para responder e veja se algum paciente tem retorno marcado ou exame para avaliar. Separe materiais e confirme que balança e equipamentos estão no lugar.",
        "Se alguém precisa de atenção especial, como um bebê recém-nascido ou uma criança com alergia importante, deixe isso visível antes de a família chegar.",
      ]),
      s("Durante o dia: use status em vez de recado verbal", [
        "Quando a agenda mostra quem está agendado, confirmado, aguardando, em atendimento ou já atendido, a recepção e o consultório falam a mesma língua sem precisar interromper a consulta.",
        "Esse fluxo também mostra a você, de relance, quanto está atrasado. Atraso acumulado é um dos principais motivos de reclamação das famílias.",
      ]),
      s("Entre uma consulta e outra: registre na hora", [
        "O melhor momento para registrar é logo depois de atender, com a consulta fresca. Deixar para o fim do dia faz o prontuário perder detalhes e empurra o trabalho para depois do horário.",
        "Modelos prontos de consulta ajudam muito: você parte de um texto-base e edita só o que é diferente. Veja [anamnese pediátrica padronizada](/blog/anamnese-pediatrica-padronizada).",
      ]),
      s("Ao fechar: o que fica pronto para amanhã", [
        "Confirme as consultas do dia seguinte, marque quem faltou e responda os pedidos pendentes. O passo a passo está em [checklist de fim de dia](/blog/checklist-fechamento-do-dia-consultorio).",
      ]),
      s("Toda semana: uma revisão de quinze minutos", [
        "Olhe quantos pacientes faltaram, quantos retornos de puericultura ficaram sem data e se algum horário vive vazio. Essa revisão rápida aponta onde ajustar sem precisar de planilhas complicadas. Para saber o que acompanhar, leia [7 indicadores simples](/blog/indicadores-consultorio-pediatrico).",
      ]),
    ],
    faq: [
      {
        q: "Quanto tempo por dia uma boa rotina de organização toma?",
        a: 'Em geral, uns cinco minutos antes de abrir e dez ao fechar. O ganho é que o resto do dia flui sem interrupções para perguntar "quem é o próximo" ou "cadê o exame".',
      },
      {
        q: "Posso organizar a rotina só com papel?",
        a: "Pode, mas o papel não avisa quando um retorno ficou sem data nem calcula faltas. Um sistema simples faz esse acompanhamento por você.",
      },
    ],
    cta: 'No PediFlux, a tela "Hoje" mostra a agenda do dia com o status de cada paciente e os pedidos de agendamento que aguardam resposta.',
    related: ["checklist-fechamento-do-dia-consultorio", "indicadores-consultorio-pediatrico"],
  },
  {
    slug: "consultorio-pediatrico-sem-secretaria",
    title: "Consultório pediátrico sem secretária: dá para fazer?",
    description:
      "Veja o que dá para automatizar em um consultório pediátrico sem secretária (agenda, confirmação, lembretes) e o que ainda precisa de atenção humana.",
    category: "gestao",
    keywords: ["consultório sem secretária", "automatizar consultório", "agenda online pediatra"],
    intro:
      "Muitos pediatras começam sozinhos e atendem, agendam e respondem mensagens ao mesmo tempo. Dá para funcionar assim, desde que você saiba o que automatizar e o que não delegar à tecnologia.",
    sections: [
      s(
        "O que dá para automatizar",
        ["A maior parte do vai-e-vem de agenda é repetitiva e pode seguir um roteiro fixo:"],
        [
          "Marcação: um link público onde a família escolhe o horário livre.",
          "Confirmação: você aprova o pedido e a família é avisada.",
          "Lembrete: mensagem pronta com nome da criança, dia e hora.",
          "Retorno: convite para marcar a próxima consulta de puericultura.",
          "Resultado de exames: aviso padrão de que já pode consultar.",
        ],
      ),
      s("O que continua humano", [
        "Acolher uma mãe preocupada, decidir um encaixe numa situação difícil e orientar quando o quadro parece urgente não se resolve com automação. Esses são os momentos em que a família percebe cuidado de verdade.",
        "Defina uma regra clara: em caso de urgência, a família liga ou procura o pronto atendimento. O canal de mensagens é para agendamento e dúvidas administrativas, não para emergências.",
      ]),
      s("Como reduzir a carga sem perder o contato", [
        "Combine horários de resposta e deixe isso claro nas mensagens automáticas. Agrupar o retorno de mensagens em dois ou três momentos do dia é muito melhor do que responder a cada notificação no meio da consulta.",
        "Mais dicas em [WhatsApp do consultório: limites e boas práticas](/blog/whatsapp-do-consultorio-limites-e-boas-praticas).",
      ]),
      s("Quando é hora de contratar alguém", [
        "Se você passa mais tempo no celular do que atendendo, ou se está perdendo horários por demora na resposta, a conta mudou. Contratar alguém para a recepção passa a compensar, e as ferramentas que você já montou tornam o treinamento da pessoa muito mais rápido.",
      ]),
    ],
    faq: [
      {
        q: "Dá para atender bem sem secretária?",
        a: "Dá, desde que haja um fluxo definido para marcação, confirmação e lembrete, e uma regra clara para urgências. A tecnologia cuida do que é repetitivo e você cuida do que exige atenção.",
      },
      {
        q: "As famílias aceitam agendar sozinhas por um link?",
        a: "Em geral sim, principalmente porque é rápido e funciona fora do horário comercial. O importante é que o consultório confirme o pedido e que a família receba uma resposta clara.",
      },
    ],
    cta: "O PediFlux oferece link de agendamento para as famílias, confirmação pelo painel e mensagens de WhatsApp prontas, justamente para o pediatra que atende sozinho.",
    related: ["como-reduzir-faltas-consulta-pediatrica", "link-de-agendamento-para-consultorio"],
  },
  {
    slug: "quanto-tempo-reservar-consulta-pediatrica",
    title: "Quanto tempo reservar para cada consulta pediátrica",
    description:
      "Puericultura, doença aguda, retorno ou vacina: como definir a duração de cada tipo de consulta pediátrica para uma agenda sem atrasos e sem horários vazios.",
    category: "gestao",
    keywords: [
      "duração consulta pediatria",
      "tempo de consulta",
      "agenda pediátrica",
      "puericultura tempo",
    ],
    intro:
      "Não existe um tempo único certo para a consulta pediátrica. Existe o tempo que funciona para o seu jeito de atender, medido na prática e ajustado por tipo de consulta.",
    sections: [
      s("Por que o tipo de consulta muda tudo", [
        "Uma puericultura envolve medidas, orientação sobre alimentação, sono e desenvolvimento, e conversa com a família. Uma consulta por febre é mais focada. Um retorno costuma ser mais curto. Tratar todas como iguais gera atraso de um lado e horário ocioso do outro.",
      ]),
      s("Um ponto de partida (e só um ponto de partida)", [
        "Como exemplo, muitos consultórios começam reservando um pouco mais de tempo para a primeira consulta e para a puericultura, e um tempo menor para retorno e doença aguda. Esses números não são regra: cada pediatra ajusta conforme sua prática, sua faixa etária e o perfil de pacientes.",
        "O mais importante é escolher um tempo-padrão para os horários livres e deixar exceções (consulta mais longa) como uma escolha consciente na hora de agendar.",
      ]),
      so(
        "Como descobrir o seu tempo real",
        [
          "Chute inicial funciona, mas dados funcionam melhor. Faça este exercício por duas semanas:",
        ],
        [
          "Anote o horário de entrada e de saída de cada consulta.",
          "Separe por tipo: puericultura, doença aguda, retorno, vacina.",
          "Calcule o tempo médio de cada tipo.",
          "Arredonde para cima, acrescentando uma pequena folga para imprevistos.",
        ],
      ),
      s("Cuidado com o efeito dominó", [
        "Atrasar dez minutos na primeira consulta do dia pode virar uma hora de espera no fim da tarde. Uma folga pequena embutida em cada bloco, ou uma pausa no meio do turno, absorve imprevistos sem derrubar o resto da agenda.",
        "Falamos mais sobre isso em [encaixes e urgências](/blog/encaixe-de-consultas-pediatria).",
      ]),
    ],
    faq: [
      {
        q: "Qual é a duração ideal de uma consulta de puericultura?",
        a: "Não há um número único. Depende da idade da criança, da necessidade de orientação e do seu estilo de atendimento. Meça o seu tempo real por duas semanas e use essa média como base.",
      },
      {
        q: "Posso ter durações diferentes na mesma agenda?",
        a: "Pode. Defina uma duração-padrão e ajuste caso a caso quando a consulta exigir mais tempo, como a primeira consulta de um recém-nascido.",
      },
    ],
    cta: "No PediFlux você define a duração padrão da consulta e pode ajustar o tempo de cada agendamento, para a agenda refletir a sua realidade.",
    related: ["indicadores-consultorio-pediatrico", "modelo-de-prontuario-puericultura"],
  },
  {
    slug: "indicadores-consultorio-pediatrico",
    title: "7 indicadores simples para acompanhar seu consultório",
    description:
      "Taxa de faltas, ocupação da agenda, retornos de puericultura e mais: 7 indicadores fáceis de calcular para o pediatra acompanhar o consultório sem planilhas complicadas.",
    category: "gestao",
    keywords: [
      "indicadores consultório",
      "taxa de faltas",
      "ocupação da agenda",
      "métricas consultório médico",
    ],
    intro:
      "Você não precisa de um painel cheio de gráficos. Sete números simples, olhados uma vez por semana, já mostram onde o consultório está ganhando ou perdendo tempo.",
    sections: [
      s(
        "Os sete indicadores",
        ["Cada um responde a uma pergunta prática sobre o dia a dia:"],
        [
          "**Taxa de faltas:** pacientes que faltaram dividido pelos agendados.",
          "**Ocupação da agenda:** horários preenchidos dividido pelos horários disponíveis.",
          "**Retornos de puericultura agendados:** crianças com próxima consulta marcada dividido pelas que precisam de retorno.",
          "**Tempo de espera:** diferença entre o horário marcado e o início do atendimento.",
          "**Pedidos online confirmados:** pedidos de agendamento aprovados dividido pelos recebidos.",
          "**Novos pacientes por mês:** famílias que chegam pela primeira vez.",
          "**Consultas com medidas registradas:** peso, estatura e perímetro cefálico preenchidos quando indicados.",
        ],
      ),
      s("Como calcular sem complicar", [
        "A maioria desses números sai de contagens simples. Se a agenda registra o status de cada paciente (agendado, atendido, faltou), a taxa de faltas é só uma divisão. O ideal é que o sistema deixe esses dados à mão, para você não precisar reconstruir tudo no fim do mês.",
      ]),
      s("Como interpretar sem se enganar", [
        "Um número isolado diz pouco. Compare com a semana anterior e com o mesmo período do mês passado. Uma queda de ocupação em semana de feriado não é problema; a mesma queda em semana comum merece atenção.",
        "Mais importante: cada indicador deve levar a uma ação. Faltas altas pedem lembretes melhores (veja [como reduzir faltas](/blog/como-reduzir-faltas-consulta-pediatrica)). Retornos sem data pedem uma rotina de convite (veja [mensagem de retorno de puericultura](/blog/mensagem-de-retorno-puericultura-whatsapp)).",
      ]),
      s("Por onde começar", [
        "Escolha dois indicadores para acompanhar no primeiro mês: taxa de faltas e retornos de puericultura agendados. Quando virarem hábito, acrescente os outros.",
      ]),
    ],
    faq: [
      {
        q: "Qual indicador é mais importante para um pediatra?",
        a: "Para a maioria dos consultórios, a taxa de faltas e a taxa de retornos de puericultura agendados, porque afetam diretamente a receita e o acompanhamento das crianças.",
      },
      {
        q: "Com que frequência devo olhar esses números?",
        a: "Uma vez por semana basta. Mais do que isso gera ansiedade sem trazer decisões novas, e menos do que isso deixa problemas crescerem sem você perceber.",
      },
    ],
    cta: "Como o PediFlux guarda o status de cada atendimento, os dados para calcular faltas e ocupação ficam organizados desde o primeiro dia.",
    related: [
      "como-reduzir-faltas-consulta-pediatrica",
      "rotina-consultorio-pediatrico-organizada",
    ],
  },
  {
    slug: "como-atender-irmaos-no-mesmo-horario",
    title: "Atender irmãos: como organizar agenda e prontuário",
    description:
      "Famílias com vários filhos são comuns na pediatria. Veja como agendar irmãos em sequência, manter um prontuário por criança e não misturar informações.",
    category: "gestao",
    keywords: [
      "atender irmãos",
      "agenda irmãos pediatria",
      "prontuário irmãos",
      "família pediatria",
    ],
    intro:
      "Quem atende pediatria sabe: uma família costuma trazer mais de uma criança. A agenda e o prontuário precisam dar conta disso sem confusão e sem trabalho em dobro.",
    sections: [
      s("Na agenda: horários em sequência", [
        "Agendar irmãos um depois do outro poupa uma viagem da família e deixa a conversa mais fluida. Combine isso com a recepção: ao marcar o primeiro filho, pergunte se há outro que precisa de consulta no mesmo dia.",
        "Se os horários não são colados, avise a família de antemão. Surpresa com espera é o que mais gera irritação.",
      ]),
      s("No prontuário: uma ficha por criança, uma família por trás", [
        "Cada criança precisa do seu próprio prontuário, com histórico, medidas e exames separados. Misturar informações de irmãos é um risco clínico e de privacidade.",
        "Ao mesmo tempo, os dados do responsável (nome, telefone, e-mail) são os mesmos. O ideal é que o sistema reconheça a família e evite cadastrar a mesma mãe várias vezes.",
      ]),
      s("Cuidados com a privacidade", [
        "Mesmo dentro da mesma família, o histórico de uma criança não deve aparecer no cadastro da outra. Ao compartilhar exames ou resultados, confira para qual criança está enviando. Leia mais em [LGPD no consultório pediátrico](/blog/lgpd-consultorio-pediatrico-guia-pratico).",
      ]),
      s("Na comunicação: uma mensagem, vários filhos", [
        'Quando a família tem acesso a um portal ou a um link, ela se beneficia de ver todos os filhos num só lugar, com a possibilidade de alternar entre eles. Isso reduz pedidos como "manda o exame do mais novo de novo". Veja [portal da família](/blog/portal-da-familia-o-que-e-e-vantagens).',
      ]),
    ],
    faq: [
      {
        q: "Irmãos podem compartilhar o mesmo prontuário?",
        a: "Não. Cada criança deve ter prontuário próprio. O que pode ser compartilhado é o cadastro do responsável, que é o mesmo para todos os filhos.",
      },
      {
        q: "Como evitar cadastrar a mesma família duas vezes?",
        a: "Usando um sistema que reconheça o responsável pelo telefone ou documento e vincule as crianças à mesma família automaticamente.",
      },
    ],
    cta: "O PediFlux vincula irmãos à mesma família (responsável e telefone), mantém um prontuário separado para cada criança e mostra todos os filhos no portal da família.",
    related: ["portal-da-familia-o-que-e-e-vantagens", "lgpd-consultorio-pediatrico-guia-pratico"],
  },
  {
    slug: "pediatra-solo-ou-clinica-o-que-muda-na-gestao",
    title: "Pediatra solo ou clínica: o que muda na gestão",
    description:
      "Atender sozinho ou em clínica com vários profissionais muda agenda, prontuário e rotina. Veja as diferenças e o que observar ao escolher um sistema.",
    category: "gestao",
    keywords: [
      "pediatra autônomo",
      "clínica pediátrica",
      "gestão clínica médica",
      "consultório solo",
    ],
    intro:
      "Gerir um consultório com um pediatra é bem diferente de gerir uma clínica com vários. Entender essa diferença ajuda a escolher o formato certo e o sistema certo.",
    sections: [
      s("No consultório solo: simplicidade é a meta", [
        "Com um só profissional, a prioridade é tirar atrito. Uma agenda, um prontuário e poucas telas. Quanto menos configuração, mais tempo para atender. Ferramentas pesadas, pensadas para hospitais, costumam atrapalhar mais do que ajudar.",
      ]),
      s("Na clínica: padronização e permissões", [
        "Com mais gente, entram novas perguntas: quem pode ver o prontuário de quem? Cada médico tem sua agenda? A recepção enxerga dados clínicos ou só horários? O sistema precisa separar o que cada papel pode fazer.",
        "Também cresce a necessidade de padronizar modelos de consulta, para que o registro tenha o mesmo nível de detalhe independentemente do profissional.",
      ]),
      s("O que muda na agenda", [
        "No solo, um bloqueio de horário resolve almoço e congresso. Na clínica, é preciso gerenciar várias agendas, salas compartilhadas e substituições. Qualquer mudança vira mensagem para vários pacientes ao mesmo tempo.",
      ]),
      s("Como decidir", [
        "Pergunte-se quantos profissionais atenderão nos próximos doze meses. Escolher um sistema que atende a realidade atual e a próxima etapa evita troca no meio do caminho. Veja [como escolher um sistema para pediatra](/blog/como-escolher-sistema-para-pediatra).",
      ]),
    ],
    faq: [
      {
        q: "Um sistema para consultório solo serve para clínica?",
        a: "Depende. Se ele não separa permissões por perfil nem gerencia várias agendas, vai faltar recurso quando a equipe crescer. Confira isso antes de contratar.",
      },
      {
        q: "Vale começar solo e crescer depois?",
        a: "Vale, desde que o sistema escolhido acompanhe o crescimento. Perguntar ao fornecedor como é o caminho para mais profissionais evita surpresas.",
      },
    ],
    cta: "O PediFlux foi pensado para o consultório pediátrico que quer simplicidade: poucas telas, tudo o que importa na rotina e nada de configuração pesada.",
    related: ["como-escolher-sistema-para-pediatra", "consultorio-pediatrico-sem-secretaria"],
  },
  {
    slug: "checklist-fechamento-do-dia-consultorio",
    title: "Checklist de fim de dia no consultório pediátrico",
    description:
      "Dez minutos no fim do expediente deixam o dia seguinte pronto. Veja o checklist de fechamento do consultório pediátrico: agenda, prontuário, pendências e mensagens.",
    category: "gestao",
    keywords: ["checklist consultório", "fechamento do dia", "rotina fim de expediente"],
    intro:
      "O fim do dia é o melhor momento para evitar problemas de amanhã. Um checklist curto, sempre igual, transforma isso em hábito.",
    sections: [
      so(
        "O checklist em seis passos",
        [
          "Imprima, cole na parede ou deixe como lembrete no sistema. O importante é repetir todos os dias:",
        ],
        [
          "Marcar quem faltou e atualizar o status de todos os pacientes do dia.",
          "Conferir se todas as consultas foram registradas no prontuário.",
          "Responder pedidos de agendamento pendentes.",
          "Enviar os lembretes das consultas do dia seguinte.",
          "Anotar pendências: exames para avaliar, retornos sem data, ligações a devolver.",
          "Olhar a agenda de amanhã e ajustar o que for necessário.",
        ],
      ),
      s("Por que o status importa tanto", [
        'Quem não marca "faltou" no dia perde a informação. Depois de uma semana, ninguém lembra quem avisou e quem sumiu. Esse registro é a base para calcular faltas e agir sobre elas. Veja [como reduzir faltas](/blog/como-reduzir-faltas-consulta-pediatrica).',
      ]),
      s("Fechamento do prontuário", [
        "Consultas sem registro viram dívida. Se alguma ficou para depois, anote qual foi e feche antes de sair. Registros feitos de memória no dia seguinte costumam perder detalhes importantes.",
      ]),
      s("Dez minutos que valem a pena", [
        "A rotina parece pequena, mas muda a manhã seguinte: você chega sabendo o que esperar, a equipe sabe o que fazer, e a família recebe lembretes no tempo certo. Combine com [rotina de um consultório organizado](/blog/rotina-consultorio-pediatrico-organizada).",
      ]),
    ],
    faq: [
      {
        q: "O checklist de fechamento precisa ser feito todos os dias?",
        a: "Sim. O valor está na regularidade. Um fechamento semanal acumula pendências e perde o efeito de deixar o dia seguinte pronto.",
      },
      {
        q: "Quem deve fazer o fechamento do dia?",
        a: "Se há recepção, ela cuida de agenda e lembretes, e o médico fecha o prontuário. No consultório solo, uma única pessoa faz tudo em cerca de dez minutos.",
      },
    ],
    cta: "No PediFlux, atualizar o status do paciente e abrir os pedidos pendentes leva poucos cliques, o que torna o fechamento do dia rápido.",
    related: ["rotina-consultorio-pediatrico-organizada", "indicadores-consultorio-pediatrico"],
  },
];
