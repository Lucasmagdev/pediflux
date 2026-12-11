import { PRICE_FROM } from "../../site";
import { s, so, type Post } from "../types";

export const software: Post[] = [
  {
    slug: "como-escolher-sistema-para-pediatra",
    title: "Como escolher um sistema de gestão para pediatra",
    description:
      "Critérios práticos para escolher um sistema para consultório pediátrico: curvas de crescimento, agenda, prontuário, família, segurança, suporte e custo.",
    category: "software",
    keywords: [
      "sistema para pediatra",
      "software pediatria",
      "melhor sistema consultório pediátrico",
      "escolher sistema médico",
    ],
    intro:
      "Escolher um sistema é decidir como o consultório vai funcionar pelos próximos anos. Alguns critérios claros evitam arrependimento e troca no meio do caminho.",
    sections: [
      s("Comece pelo que você faz todo dia", [
        "Liste suas tarefas diárias: agendar, atender, registrar medidas, conferir exames, avisar famílias. O sistema certo é o que faz essas coisas bem, não o que tem mais botões. Funcionalidade que você nunca vai usar só complica.",
      ]),
      s(
        "Critérios específicos de pediatria",
        ["Confira se vem pronto, sem adaptações:"],
        [
          "Curvas de crescimento da OMS com percentil, escore Z e idade corrigida.",
          "Registro de medidas ao longo do tempo.",
          "Modelos de consulta por faixa etária.",
          "Famílias com vários filhos.",
          "Acompanhamento de retornos de puericultura.",
        ],
      ),
      s("Critérios gerais que não podem faltar", [
        "Segurança e privacidade dos dados, backup, controle de acesso, suporte rápido e possibilidade de exportar seus dados se você sair. Veja [perguntas para fazer antes de contratar](/blog/perguntas-para-fazer-antes-de-contratar-software-medico).",
      ]),
      s("Custo total, não só a mensalidade", [
        "Considere implantação, treinamento, suporte, e o que cobra a mais por usuário, por profissional ou por armazenamento. Leia [quanto custa um sistema para consultório](/blog/quanto-custa-sistema-para-consultorio).",
      ]),
      s("Teste de verdade", [
        "Use o período de teste com consultas reais: cadastre um paciente, registre uma consulta com medidas, marque e remarque. Dez minutos de uso valem mais que uma hora de apresentação comercial.",
      ]),
    ],
    faq: [
      {
        q: "Vale a pena um sistema só para pediatria?",
        a: "Para quem atende só crianças, geralmente sim, porque curvas, modelos e rotina de puericultura já vêm prontos. Veja [sistema específico ou genérico](/blog/sistema-especifico-para-pediatria-ou-generico).",
      },
      {
        q: "Quanto tempo leva para me adaptar a um sistema novo?",
        a: "Em sistemas simples, a adaptação costuma levar poucos dias. Ter um plano de implantação ajuda: veja [como implantar em 7 dias](/blog/como-implantar-sistema-no-consultorio-em-7-dias).",
      },
    ],
    cta: "O PediFlux oferece 7 dias de teste grátis com todos os recursos, sem cartão, justamente para você testar com consultas reais.",
    related: [
      "sistema-especifico-para-pediatria-ou-generico",
      "perguntas-para-fazer-antes-de-contratar-software-medico",
    ],
  },
  {
    slug: "sistema-especifico-para-pediatria-ou-generico",
    title: "Sistema específico para pediatria ou genérico: qual escolher",
    description:
      "Sistema feito para pediatria ou um sistema médico genérico? Compare curvas de crescimento, modelos de consulta, rotina de puericultura e custo para decidir.",
    category: "software",
    keywords: [
      "software pediatria x genérico",
      "sistema médico genérico",
      "sistema pediátrico",
      "prontuário genérico pediatria",
    ],
    intro:
      "Sistemas genéricos atendem todas as especialidades, e isso tem vantagens. Para o pediatra, porém, os detalhes da especialidade fazem muita diferença na rotina.",
    sections: [
      s("Onde o sistema genérico ajuda", [
        "Costuma ter mais integrações, mais recursos administrativos (como faturamento de convênios) e atende clínicas com várias especialidades sob o mesmo sistema. Para clínicas multiprofissionais, essa amplitude pode ser decisiva.",
      ]),
      s("Onde o específico ajuda", [
        "Em pediatria, o dia a dia gira em torno de crescimento, desenvolvimento, retorno e famílias. Sistemas específicos já trazem curvas de crescimento, idade corrigida, modelos por faixa etária e vínculo entre irmãos, sem você precisar adaptar planilhas ou campos livres.",
      ]),
      s("Seja honesto sobre o que você precisa", [
        "Faça uma lista de obrigatórios. Se você precisa de faturamento de convênio com padrão TISS, receituário com assinatura digital ou telemedicina integrada, isso pode ser eliminatório. Como exemplo, o PediFlux hoje foca em agenda, prontuário e curvas de crescimento e não faz faturamento de convênios: quem precisa disso deve avaliar outras opções.",
      ]),
      s("Pergunte sobre a evolução", [
        "Um sistema específico precisa continuar evoluindo. Pergunte ao fornecedor como recebe sugestões e o que está no plano de desenvolvimento. Veja também [como escolher um sistema](/blog/como-escolher-sistema-para-pediatra).",
      ]),
    ],
    faq: [
      {
        q: "Sistema específico é mais caro?",
        a: "Nem sempre. Muitos sistemas específicos para consultório pequeno têm preço de entrada baixo, justamente por terem escopo mais enxuto. Compare o custo total.",
      },
      {
        q: "Posso trocar depois se não gostar?",
        a: "Pode, desde que consiga exportar seus dados. Pergunte antes de contratar como funciona a exportação do histórico.",
      },
    ],
    cta: "O PediFlux é específico para pediatria e transparente sobre o que faz e o que não faz: agenda, prontuário e curvas da OMS, sem faturamento de convênios.",
    related: ["como-escolher-sistema-para-pediatra", "quanto-custa-sistema-para-consultorio"],
  },
  {
    slug: "quanto-custa-sistema-para-consultorio",
    title: "Quanto custa um sistema para consultório pediátrico",
    description:
      "Como os preços de sistemas para consultório são compostos: mensalidade, usuários, armazenamento, implantação e extras. Veja como comparar o custo real.",
    category: "software",
    keywords: [
      "quanto custa sistema consultório",
      "preço software médico",
      "mensalidade prontuário eletrônico",
      "custo sistema clínica",
    ],
    intro:
      "A mensalidade anunciada raramente é o custo real. Entender como o preço é composto ajuda a comparar de forma justa.",
    sections: [
      s(
        "Como os preços costumam ser montados",
        ["Os modelos mais comuns:"],
        [
          "Valor fixo por consultório.",
          "Valor por profissional ou por usuário.",
          "Planos por faixa de recursos (básico, intermediário, completo).",
          "Cobrança extra por armazenamento de arquivos.",
        ],
      ),
      s("Custos que aparecem depois", [
        "Fique atento a taxa de implantação, treinamento, módulos opcionais (como portal do paciente), integrações e suporte prioritário. Peça sempre o valor final para o seu cenário, com o número de profissionais e de usuários que você terá.",
      ]),
      s("Compare pelo que você realmente usa", [
        "Um plano barato que não tem as curvas de crescimento pode sair mais caro se você precisar de uma ferramenta paralela. Um plano caro com 80% de recursos inúteis também não compensa.",
      ]),
      s("Um exemplo transparente", [
        `O PediFlux tem três planos mensais a partir de ${PRICE_FROM} (Essencial, Plus e Pro), com 2 meses de desconto no pagamento anual, e 7 dias de teste grátis. O portal da família entra a partir do plano Plus. Os valores atuais estão na página de planos.`,
        "Para a escolha em si, veja [como escolher um sistema para pediatra](/blog/como-escolher-sistema-para-pediatra).",
      ]),
    ],
    faq: [
      {
        q: "Vale pagar o plano anual?",
        a: "Em geral o desconto é bom, mas só vale se você já testou e tem certeza de que o sistema atende. Teste primeiro no mensal ou no período grátis.",
      },
      {
        q: "O que acontece se eu parar de pagar?",
        a: "Pergunte antes de contratar. Em alguns serviços você perde o acesso; em outros, a conta passa a funcionar só para leitura. O ideal é poder exportar seus dados.",
      },
    ],
    cta: `Veja os planos do PediFlux na página de planos: a partir de ${PRICE_FROM} por mês, com 7 dias grátis para testar.`,
    related: [
      "como-escolher-sistema-para-pediatra",
      "perguntas-para-fazer-antes-de-contratar-software-medico",
    ],
  },
  {
    slug: "como-implantar-sistema-no-consultorio-em-7-dias",
    title: "Como implantar um sistema no consultório em 7 dias",
    description:
      "Plano dia a dia para implantar um sistema de gestão no consultório pediátrico em uma semana: configuração, cadastro, treino da equipe e virada sem sustos.",
    category: "software",
    keywords: [
      "implantar sistema consultório",
      "implantação software médico",
      "migrar para sistema digital",
      "plano de implantação",
    ],
    intro:
      "Implantar um sistema não precisa travar o consultório. Com um plano simples, em uma semana você sai do papel ou da planilha para o digital.",
    sections: [
      so(
        "Plano de sete dias",
        ["Uma sequência possível, adaptável ao seu ritmo:"],
        [
          "**Dia 1:** crie a conta, configure seus dados, horários de atendimento e duração da consulta.",
          "**Dia 2:** ajuste os modelos de consulta e as mensagens que as famílias recebem.",
          "**Dia 3:** cadastre os pacientes mais frequentes (apenas os ativos).",
          "**Dia 4:** teste a agenda e o link de agendamento com consultas de mentira.",
          "**Dia 5:** treine a equipe, se houver, e faça um ensaio completo de um dia de atendimento.",
          "**Dia 6:** divulgue o link para as famílias e ajuste o que aparecer.",
          "**Dia 7:** vire a chave: a partir de hoje toda consulta nova entra no sistema.",
        ],
      ),
      s("O que preparar antes", [
        "Junte seus horários, a lista dos pacientes mais ativos e as mensagens que você já usa. Quanto mais preparado, menos tempo o sistema toma. Veja [do prontuário em papel para o digital](/blog/prontuario-papel-para-digital-migracao).",
      ]),
      s("Aposte em poucos recursos primeiro", [
        "Comece com agenda, cadastro e registro de consulta. Os demais recursos entram depois, conforme o uso. Tentar usar tudo na primeira semana gera frustração.",
      ]),
      s("Peça ajuda cedo", [
        "Anote dúvidas e leve ao suporte logo no início. Problemas pequenos resolvidos no primeiro dia não viram hábitos ruins. Confira também [como escolher um sistema](/blog/como-escolher-sistema-para-pediatra).",
      ]),
    ],
    faq: [
      {
        q: "Preciso fechar o consultório para implantar?",
        a: "Não. Você implanta em paralelo e vira a chave num dia combinado. Nos primeiros dias, é natural manter o papel como apoio.",
      },
      {
        q: "Vale cadastrar todos os pacientes antigos?",
        a: "Não precisa. Cadastre os ativos e vá incluindo os demais conforme voltam.",
      },
    ],
    cta: "O PediFlux tem 7 dias de teste grátis e configuração rápida: você pode seguir este plano usando o próprio período de teste.",
    related: [
      "prontuario-papel-para-digital-migracao",
      "perguntas-para-fazer-antes-de-contratar-software-medico",
    ],
  },
  {
    slug: "perguntas-para-fazer-antes-de-contratar-software-medico",
    title: "10 perguntas antes de contratar um software médico",
    description:
      "Dez perguntas que todo pediatra deve fazer ao fornecedor antes de contratar um sistema: dados, backup, exportação, certificação, suporte, custo e cancelamento.",
    category: "software",
    keywords: [
      "perguntas contratar software médico",
      "contratar sistema clínica",
      "avaliar fornecedor software",
      "checklist sistema médico",
    ],
    intro:
      "Uma apresentação comercial mostra o melhor do produto. As perguntas certas mostram o resto. Leve esta lista para qualquer conversa.",
    sections: [
      so(
        "As dez perguntas",
        ["Anote as respostas e compare entre fornecedores:"],
        [
          "Onde ficam armazenados os meus dados e quem tem acesso a eles?",
          "Como e com que frequência é feito o backup? Como restaurar?",
          "Posso exportar todos os meus dados se quiser sair? Em que formato?",
          "O sistema tem alguma certificação (como a da SBIS)? Em que nível?",
          "Como ele atende à LGPD e o que consta no contrato sobre dados?",
          "Quais perfis de acesso existem (médico, recepção)?",
          "Como funciona o suporte, em que horários e por qual canal?",
          "Quais recursos estão em cada plano e o que é cobrado à parte?",
          "O que acontece se eu parar de pagar?",
          "Como o sistema evolui? Posso sugerir melhorias?",
        ],
      ),
      s("Respostas vagas são resposta", [
        "Se o fornecedor não souber explicar onde ficam seus dados ou como exportar, trate isso como um sinal de alerta. Transparência sobre limitações é um bom sinal; promessas que parecem boas demais, não.",
      ]),
      s("Peça para ver, não só ouvir", [
        'Em vez de aceitar um "sim, temos", peça para ver o recurso funcionando. E, sempre que possível, teste com um paciente de mentira no período de teste. Mais em [como escolher um sistema](/blog/como-escolher-sistema-para-pediatra).',
      ]),
      s("Leia o que importa no contrato", [
        "Verifique prazo de fidelidade, regras de cancelamento, reajuste e responsabilidade sobre os dados. Se algo não estiver claro, peça por escrito. Veja [certificação SBIS](/blog/certificacao-sbis-prontuario-eletronico) e [LGPD no consultório](/blog/lgpd-consultorio-pediatrico-guia-pratico).",
      ]),
    ],
    faq: [
      {
        q: "É normal um sistema ter fidelidade mínima?",
        a: "Algumas empresas têm, outras não. O importante é saber antes de contratar e ler as regras de cancelamento e de reajuste.",
      },
      {
        q: "O que fazer se o fornecedor não responder a alguma pergunta?",
        a: "Insista por escrito. Se continuar sem resposta, considere isso um motivo para avaliar outras opções.",
      },
    ],
    cta: "Pode fazer essas perguntas ao PediFlux também: o teste de 7 dias é o momento ideal para tirar todas as dúvidas.",
    related: ["como-escolher-sistema-para-pediatra", "quanto-custa-sistema-para-consultorio"],
  },
];
