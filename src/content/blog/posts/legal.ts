import { s, type Post } from "../types";

export const legal: Post[] = [
  {
    slug: "lgpd-consultorio-pediatrico-guia-pratico",
    title: "LGPD no consultório pediátrico: guia prático",
    description:
      "O que a LGPD pede de um consultório pediátrico: dados sensíveis, base legal, segurança, direitos dos pais e passos práticos para se adequar sem complicação.",
    category: "legal",
    keywords: [
      "LGPD consultório médico",
      "LGPD pediatria",
      "lei geral de proteção de dados saúde",
      "adequação LGPD clínica",
    ],
    intro:
      "Consultório lida com dados de saúde de crianças, e a LGPD trata isso com atenção especial. A boa notícia: a adequação começa com práticas simples e cabe na rotina.",
    sections: [
      s("Dados de saúde são dados sensíveis", [
        "A Lei Geral de Proteção de Dados (Lei 13.709/2018) classifica dados de saúde como dados pessoais sensíveis, que exigem mais cuidado no tratamento. Prontuário, exames, histórico e até a agenda, quando indica o motivo da consulta, entram nessa categoria.",
      ]),
      s("Base legal: nem sempre é consentimento", [
        "A lei prevê que dados sensíveis podem ser tratados, entre outras hipóteses, para a tutela da saúde, em procedimentos realizados por profissionais de saúde, serviços de saúde ou autoridade sanitária. É o caso do atendimento clínico. Para outros usos (como enviar conteúdo promocional), o consentimento costuma ser necessário.",
      ]),
      s(
        "Passos práticos para se adequar",
        ["Um roteiro enxuto para começar:"],
        [
          "Mapeie quais dados você coleta, onde ficam e quem acessa.",
          "Colete só o que realmente usa.",
          "Controle acessos: cada pessoa com seu login e só o que precisa ver.",
          "Proteja os dispositivos e use sistemas com segurança adequada.",
          "Escreva uma política de privacidade clara. Veja [estrutura de política de privacidade](/blog/politica-de-privacidade-consultorio-estrutura).",
          "Defina o que fazer em caso de incidente, como perda de celular ou vazamento.",
        ],
      ),
      s("Direitos de quem é titular dos dados", [
        "Os responsáveis podem pedir informações sobre os dados da criança, correção de dados incorretos e outros direitos previstos na lei. Tenha um canal claro para receber esses pedidos e saiba quem responde. Leia também [dados de crianças e LGPD](/blog/dados-de-criancas-lgpd-consentimento).",
        "Este texto é informativo e não substitui orientação jurídica. Consulte um advogado especializado para o seu caso.",
      ]),
    ],
    faq: [
      {
        q: "O consultório pequeno precisa se adequar à LGPD?",
        a: "Sim, a lei vale para qualquer porte. O que muda é a escala do que se faz. Para um consultório, a adequação costuma se concentrar em segurança, controle de acesso, política clara e atenção ao que compartilha.",
      },
      {
        q: "Preciso pedir consentimento para atender uma criança?",
        a: "Para o atendimento em si, a lei permite o tratamento de dados de saúde com base na tutela da saúde. O consentimento costuma ser exigido para usos que vão além disso, como marketing. Em dúvida, consulte um advogado.",
      },
    ],
    cta: "O PediFlux isola os dados de cada consultório e exige login individual, o que ajuda no controle de acesso que a LGPD espera.",
    related: [
      "dados-de-criancas-lgpd-consentimento",
      "politica-de-privacidade-consultorio-estrutura",
    ],
  },
  {
    slug: "prazo-guarda-prontuario-20-anos",
    title: "Prazo de guarda do prontuário: 20 anos, o que isso significa",
    description:
      "A Lei 13.787/2018 fixa em no mínimo 20 anos o prazo de guarda do prontuário a partir do último registro. Entenda o que isso muda para o consultório pediátrico.",
    category: "legal",
    keywords: [
      "prazo guarda prontuário",
      "prontuário 20 anos",
      "lei 13.787",
      "guarda de prontuário médico",
    ],
    intro:
      "Prontuário não se descarta quando a criança deixa de voltar. A lei define um prazo mínimo de guarda, e na pediatria vale pensar nele com atenção.",
    sections: [
      s("O que diz a lei", [
        "A Lei 13.787/2018, que trata da digitalização e do uso de sistemas informatizados para guarda e manuseio do prontuário, define que o prazo mínimo de guarda é de 20 anos a contar do último registro no prontuário. Só depois desse prazo é possível pensar em eliminação, observados os critérios legais.",
      ]),
      s("Contagem a partir do último registro", [
        "O prazo não começa no nascimento nem na primeira consulta. Cada novo registro reinicia a contagem. Para uma criança acompanhada por muitos anos, isso significa guardar o prontuário por décadas.",
      ]),
      s("Um ponto de atenção na pediatria", [
        "Em discussões sobre responsabilidade civil, o prazo para eventual reclamação pode ter regras próprias para menores de idade. Por isso, alguns profissionais e seus advogados preferem guardar prontuários pediátricos por mais tempo do que o mínimo legal. É uma decisão a conversar com um advogado.",
      ]),
      s("O que isso exige do seu sistema", [
        "Guardar por tanto tempo pede um sistema que mantenha os dados acessíveis e íntegros ao longo dos anos, com possibilidade de exportar. Pergunte ao fornecedor o que acontece com seus dados se você cancelar ou se o serviço encerrar. Veja [backup e segurança](/blog/backup-e-seguranca-prontuario-digital).",
        "Este texto é informativo e não substitui orientação jurídica.",
      ]),
    ],
    faq: [
      {
        q: "Posso apagar o prontuário de quem nunca mais voltou?",
        a: "Não antes do prazo mínimo legal, contado do último registro. Depois dele, a eliminação deve seguir os critérios previstos. Consulte um advogado antes de apagar qualquer prontuário.",
      },
      {
        q: "Vale o mesmo prazo para prontuário digital?",
        a: "Sim. A mesma lei trata de prontuários em papel e digitalizados, e o prazo mínimo é o mesmo.",
      },
    ],
    cta: "No PediFlux, prontuários não podem ser excluídos pelo usuário e, se a assinatura vence, a conta fica em modo somente leitura, sem apagar nada.",
    related: ["prontuario-papel-para-digital-migracao", "certificacao-sbis-prontuario-eletronico"],
  },
  {
    slug: "dados-de-criancas-lgpd-consentimento",
    title: "Dados de crianças e LGPD: consentimento e melhor interesse",
    description:
      "A LGPD tem regras próprias para dados de crianças e adolescentes. Veja o que diz o artigo 14, o papel dos pais e como aplicar isso no consultório pediátrico.",
    category: "legal",
    keywords: [
      "LGPD crianças",
      "dados de crianças consentimento",
      "artigo 14 LGPD",
      "LGPD pediatria consentimento pais",
    ],
    intro:
      "Quando o titular dos dados é uma criança, a LGPD pede atenção redobrada. O princípio que guia tudo é o melhor interesse da criança.",
    sections: [
      s("O que diz o artigo 14", [
        "A LGPD determina que o tratamento de dados de crianças e adolescentes seja realizado em seu melhor interesse. Quando o consentimento é a base usada para dados de crianças, a lei exige que seja específico e em destaque, dado por pelo menos um dos pais ou pelo responsável legal.",
      ]),
      s("Consentimento não é a única base", [
        "A Autoridade Nacional de Proteção de Dados (ANPD) já se manifestou no sentido de que o tratamento de dados de crianças e adolescentes pode se apoiar em outras bases legais, desde que o melhor interesse prevaleça. Para o atendimento clínico, isso é importante, porque a tutela da saúde é uma base própria.",
      ]),
      s(
        "O que isso muda no dia a dia",
        ["Três cuidados práticos:"],
        [
          "Converse com o responsável, que é quem fornece os dados e responde pela criança.",
          "Para usos fora do atendimento (fotos para redes sociais, depoimentos, marketing), peça consentimento específico, por escrito.",
          "Compartilhe resultados e documentos apenas com o responsável legal.",
        ],
      ),
      s("Adolescentes", [
        "Com adolescentes, a conversa sobre sigilo e participação dos pais tem nuances éticas e legais que merecem orientação específica do seu conselho profissional e de um advogado. Mais em [LGPD no consultório pediátrico](/blog/lgpd-consultorio-pediatrico-guia-pratico).",
        "Este texto é informativo e não substitui orientação jurídica.",
      ]),
    ],
    faq: [
      {
        q: "Posso postar foto de um paciente nas redes do consultório?",
        a: "Só com autorização específica e por escrito do responsável legal, e atenção às normas de publicidade médica. Na dúvida, não publique.",
      },
      {
        q: "A quem posso enviar o exame da criança?",
        a: "Ao responsável legal, por um canal seguro e confirmando que o destinatário e a criança estão corretos.",
      },
    ],
    cta: "No portal da família do PediFlux, o acesso é por link exclusivo da família, e o consultório decide quais consultas e exames compartilhar.",
    related: [
      "lgpd-consultorio-pediatrico-guia-pratico",
      "politica-de-privacidade-consultorio-estrutura",
    ],
  },
  {
    slug: "certificacao-sbis-prontuario-eletronico",
    title: "Certificação SBIS e prontuário eletrônico: o que é",
    description:
      "O que é a certificação SBIS-CFM para sistemas de prontuário eletrônico, o que significam os níveis NGS1 e NGS2 e como considerar isso ao escolher um sistema.",
    category: "legal",
    keywords: ["certificação SBIS", "NGS2", "prontuário eletrônico certificado", "SBIS CFM"],
    intro:
      "Ao pesquisar sistemas de prontuário, você vai se deparar com a sigla SBIS. Vale entender o que ela significa e como pesa na decisão.",
    sections: [
      s("O que é a certificação", [
        "A SBIS, Sociedade Brasileira de Informática em Saúde, em parceria com o Conselho Federal de Medicina, mantém um processo de certificação de sistemas de registro eletrônico em saúde. Ela avalia requisitos de segurança e de funcionamento do software.",
      ]),
      s("O que são NGS1 e NGS2", [
        "A certificação tem níveis de garantia de segurança. O NGS1 cobre requisitos básicos de segurança. O NGS2 exige, além disso, o uso de assinatura digital padrão ICP-Brasil. Historicamente, a Resolução CFM 1.821/2007 ligou a possibilidade de dispensar o papel ao uso de sistema com nível NGS2.",
      ]),
      s("A legislação evoluiu", [
        "Desde então, a Lei 13.787/2018 passou a regular a digitalização e a guarda de prontuários, o que alterou parte do cenário. Antes de eliminar qualquer documento em papel, confira as regras vigentes e fale com um profissional jurídico. Veja [prazo de guarda do prontuário](/blog/prazo-guarda-prontuario-20-anos).",
      ]),
      s("Como usar isso na escolha", [
        "A certificação é um critério, não o único. Pergunte ao fornecedor se o sistema é certificado, em que nível e o que isso significa na prática. Se não for, entenda como ele protege os dados e o que você precisaria manter em papel. Confira [perguntas antes de contratar](/blog/perguntas-para-fazer-antes-de-contratar-software-medico).",
        "Este texto é informativo e não substitui orientação jurídica.",
      ]),
    ],
    faq: [
      {
        q: "Todo sistema de prontuário precisa ter certificação?",
        a: "Para usar sistema informatizado no consultório, depende das regras vigentes e do que você pretende fazer com o papel. Se quiser dispensar o papel, a certificação e a forma de digitalização ganham importância. Confirme com seu conselho e um advogado.",
      },
      {
        q: "Como saber se um sistema é certificado?",
        a: "Pergunte ao fornecedor e confirme na lista de sistemas certificados divulgada pela própria SBIS.",
      },
    ],
    cta: "Antes de contratar qualquer sistema, inclusive o PediFlux, pergunte sobre certificação, guarda de dados e exportação: são critérios legítimos de escolha.",
    related: ["prontuario-papel-para-digital-migracao", "como-escolher-sistema-para-pediatra"],
  },
  {
    slug: "politica-de-privacidade-consultorio-estrutura",
    title: "Política de privacidade do consultório: estrutura básica",
    description:
      "Estrutura básica de política de privacidade para consultório pediátrico: dados coletados, finalidade, compartilhamento, tempo de guarda e direitos do responsável.",
    category: "legal",
    keywords: [
      "política de privacidade consultório",
      "termo de privacidade clínica",
      "LGPD documento consultório",
    ],
    intro:
      "A política de privacidade é o documento que explica, em linguagem clara, o que o consultório faz com os dados. Não precisa ser longa: precisa ser verdadeira.",
    sections: [
      s(
        "Os blocos de uma boa política",
        ["Uma estrutura simples que cobre o essencial:"],
        [
          "**Quem somos:** nome do consultório e responsável pelo tratamento.",
          "**Quais dados coletamos:** cadastro, dados clínicos, exames, contato.",
          "**Para quê usamos:** atendimento, agenda, comunicação, obrigações legais.",
          "**Com quem compartilhamos:** laboratórios, sistema de gestão, contabilidade, quando necessário.",
          "**Por quanto tempo guardamos:** conforme as regras de guarda do prontuário.",
          "**Como proteger e como exercer direitos:** canal de contato claro.",
        ],
      ),
      s("Escreva como fala", [
        "Evite juridiquês. Um responsável precisa conseguir ler em dois minutos e entender. Frases curtas, exemplos concretos e sem promessas que o consultório não consegue cumprir.",
      ]),
      s("Seja honesto sobre o que faz", [
        "Não copie uma política de outro lugar. Ela precisa refletir o que o consultório realmente faz: se usa um sistema na nuvem, diga; se envia mensagens por WhatsApp, diga. Uma política que não corresponde à prática gera mais risco do que ajuda.",
      ]),
      s("Onde publicar e como atualizar", [
        "Deixe a política acessível no site, no link de agendamento e disponível impressa na recepção. Revise sempre que o consultório mudar a forma de tratar dados e registre a data da última atualização. Veja [LGPD no consultório](/blog/lgpd-consultorio-pediatrico-guia-pratico).",
        "Este texto é informativo e não substitui orientação jurídica.",
      ]),
    ],
    faq: [
      {
        q: "Posso usar um modelo pronto de política de privacidade?",
        a: "Pode usar como ponto de partida, mas é preciso ajustar ao que o consultório realmente faz. Um advogado revisando o texto final é o caminho mais seguro.",
      },
      {
        q: "Preciso colher assinatura dos pacientes?",
        a: "Depende da base legal e do uso dos dados. Para o atendimento clínico, a política serve principalmente para dar transparência. Para usos adicionais, pode ser necessário consentimento específico.",
      },
    ],
    cta: "Se o seu consultório usa o PediFlux, mencione o sistema na política como um dos operadores dos dados, junto com os demais serviços que você utiliza.",
    related: ["lgpd-consultorio-pediatrico-guia-pratico", "dados-de-criancas-lgpd-consentimento"],
  },
];
