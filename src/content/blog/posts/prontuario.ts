import { s, so, type Post } from "../types";

export const prontuario: Post[] = [
  {
    slug: "prontuario-eletronico-pediatria-o-que-deve-ter",
    title: "Prontuário eletrônico na pediatria: o que deve ter",
    description:
      "O que um prontuário eletrônico pediátrico precisa ter além do básico: medidas, curvas, vacinas, família, exames e modelos de consulta. Veja a lista completa.",
    category: "prontuario",
    keywords: [
      "prontuário eletrônico pediatria",
      "prontuário pediátrico",
      "sistema prontuário criança",
      "prontuário digital",
    ],
    intro:
      "Prontuário de adulto e prontuário de criança não são a mesma coisa. Na pediatria, o histórico é longitudinal, depende da idade e envolve sempre uma família por trás.",
    sections: [
      s("O que é específico da pediatria", [
        "A criança cresce, e o prontuário precisa acompanhar isso. Medidas ao longo do tempo, idade calculada automaticamente, comparação com curvas de referência e um histórico que atravessa a infância inteira são o centro do trabalho, não um detalhe.",
      ]),
      s(
        "Itens que não podem faltar",
        ["Procure estes recursos antes de escolher ou migrar:"],
        [
          "Cadastro da criança com data de nascimento, sexo, idade gestacional e peso e comprimento ao nascer.",
          "Registro de peso, estatura, perímetro cefálico e IMC, com data.",
          "Curvas de crescimento e cálculo de percentil ou escore Z.",
          "Sinais vitais da consulta.",
          "Alergias e observações fixas sempre visíveis.",
          "Modelos de consulta que você edita, para não digitar tudo do zero.",
          "Exames e documentos anexados à ficha.",
        ],
      ),
      s("A família importa", [
        "O responsável é o interlocutor, e os irmãos compartilham essa mesma família. Um bom prontuário pediátrico vincula as crianças ao responsável, mas mantém um histórico separado para cada uma. Veja [como atender irmãos](/blog/como-atender-irmaos-no-mesmo-horario).",
      ]),
      s("O que o sistema deve respeitar", [
        "Prontuário é documento com valor legal e dados sensíveis. O sistema precisa controlar quem acessa, registrar o histórico e não permitir apagar registros clínicos sem rastro. Leia [prazo de guarda do prontuário](/blog/prazo-guarda-prontuario-20-anos) e [LGPD no consultório](/blog/lgpd-consultorio-pediatrico-guia-pratico).",
      ]),
    ],
    faq: [
      {
        q: "Todo sistema de prontuário serve para pediatria?",
        a: "Não. Sistemas genéricos nem sempre trazem curvas de crescimento, idade corrigida ou modelos de puericultura. Confira se isso vem pronto antes de contratar.",
      },
      {
        q: "Prontuário eletrônico tem validade legal?",
        a: "Sim, desde que atenda aos requisitos de segurança e guarda previstos na legislação e nas normas do CFM. Se você pretende dispensar o papel, confira essas regras antes. Veja [certificação SBIS](/blog/certificacao-sbis-prontuario-eletronico).",
      },
    ],
    cta: "O PediFlux nasceu para pediatria: registra medidas, calcula curvas da OMS, guarda sinais vitais e vincula irmãos à mesma família.",
    related: ["modelo-de-prontuario-puericultura", "como-escolher-sistema-para-pediatra"],
  },
  {
    slug: "modelo-de-prontuario-puericultura",
    title: "Modelo de prontuário para consulta de puericultura",
    description:
      "Estrutura prática de prontuário para puericultura: o que registrar em cada parte da consulta, de medidas a orientações, para ganhar tempo sem perder qualidade.",
    category: "prontuario",
    keywords: [
      "modelo prontuário puericultura",
      "consulta de puericultura",
      "registro puericultura",
      "modelo de consulta pediátrica",
    ],
    intro:
      "Um modelo de puericultura não engessa a consulta. Ele garante que nada importante seja esquecido e deixa você livre para escrever só o que é específico daquela criança.",
    sections: [
      s(
        "Estrutura sugerida",
        ["Uma sequência que cobre o essencial, para você adaptar à sua prática:"],
        [
          '**Queixa ou motivo:** em puericultura costuma ser "consulta de rotina".',
          "**História:** alimentação, sono, eliminações, desenvolvimento e intercorrências desde a última consulta.",
          "**Vacinação:** situação do calendário que você adota.",
          "**Medidas:** peso, comprimento ou estatura, perímetro cefálico e IMC, quando indicado.",
          "**Exame físico:** com modelo-padrão editável.",
          "**Avaliação do crescimento:** leitura das curvas.",
          "**Orientações:** o que foi conversado com a família.",
          "**Conduta e retorno:** o que fazer e quando voltar.",
        ],
      ),
      s("Ajuste por faixa etária", [
        "O modelo de um bebê de poucas semanas é diferente do de um escolar. Ter versões por idade, por exemplo um modelo de 1 mês e outro de 6 meses, reduz muito o tempo de preenchimento. A base do texto muda, e você só edita o que for particular.",
      ]),
      s("Registre o que você orientou", [
        "Orientações antecipatórias (alimentação, sono, prevenção de acidentes) são parte importante da puericultura e costumam ficar fora do registro. Anotar o que foi orientado protege você e ajuda na consulta seguinte.",
      ]),
      s("Defina o retorno antes de a família sair", [
        "Conclua cada consulta com a próxima data ou ao menos a janela de retorno. Retorno sem data costuma virar retorno que não acontece. Veja [mensagem de retorno](/blog/mensagem-de-retorno-puericultura-whatsapp) e [puericultura: como organizar os retornos](/blog/puericultura-o-que-e-e-como-organizar-retornos).",
      ]),
    ],
    faq: [
      {
        q: "Posso usar o mesmo modelo para todas as idades?",
        a: "Pode, mas perde-se muito do ganho de tempo. Modelos por faixa etária já trazem perguntas e orientações próprias da idade e exigem menos edição.",
      },
      {
        q: "O modelo substitui o julgamento clínico?",
        a: "Não. Ele é um ponto de partida de texto. O que vale é o que você avalia e registra na consulta.",
      },
    ],
    cta: "O PediFlux traz modelos prontos de consulta (como puericultura de 1 mês e de 6 meses) que você edita livremente.",
    related: ["anamnese-pediatrica-padronizada", "puericultura-o-que-e-e-como-organizar-retornos"],
  },
  {
    slug: "como-registrar-sinais-vitais-na-consulta-pediatrica",
    title: "Como registrar sinais vitais na consulta pediátrica",
    description:
      "Frequência cardíaca, temperatura, saturação e frequência respiratória: como registrar sinais vitais no prontuário da criança de forma útil e comparável.",
    category: "prontuario",
    keywords: [
      "sinais vitais pediatria",
      "registro sinais vitais criança",
      "frequência cardíaca criança prontuário",
    ],
    intro:
      "Registrar sinais vitais é rápido, mas só ajuda se o registro for consistente. A mesma medida, anotada do mesmo jeito, permite comparar uma consulta com a outra.",
    sections: [
      s("O que costuma entrar no registro", [
        "Os quatro mais comuns na consulta de rotina são frequência cardíaca, frequência respiratória, temperatura e saturação de oxigênio. Outros, como pressão arterial, entram conforme a idade e a indicação clínica.",
      ]),
      s("Registre com contexto", [
        "Uma criança chorando eleva frequência cardíaca e respiratória. Uma temperatura medida no braço não é igual a uma medida em outro local. Anotar a condição da medida (criança calma, febril, no colo) e o local da temperatura torna o dado interpretável depois.",
      ]),
      s("Compare com a referência certa", [
        "Os valores esperados variam muito com a idade, e cada serviço adota suas tabelas de referência. Use a que você já segue na prática e mantenha a mesma ao longo do acompanhamento. Qualquer interpretação é clínica e pertence ao pediatra.",
      ]),
      s("Mostre a evolução", [
        "O valor de uma medida isolada é pequeno. O de uma série ao longo de consultas é muito maior. Um sistema que mostra a sequência de sinais vitais ajuda a perceber mudanças que passariam despercebidas olhando só a consulta do dia. Combine com as medidas de crescimento em [quais medidas acompanhar](/blog/quais-medidas-acompanhar-peso-estatura-pc-imc).",
      ]),
    ],
    faq: [
      {
        q: "Preciso registrar sinais vitais em toda consulta?",
        a: "Isso é decisão sua e do tipo de consulta. Em quadros agudos costumam ser fundamentais; em puericultura, muitos pediatras registram conforme a necessidade.",
      },
      {
        q: "Onde guardar os valores de referência?",
        a: "Em um material de consulta que você já utiliza e confia. O prontuário deve armazenar o que foi medido, e a interpretação continua sendo sua.",
      },
    ],
    cta: "O PediFlux permite registrar frequência cardíaca, temperatura, saturação e frequência respiratória em cada consulta e mostra a evolução em um cartão.",
    related: ["anamnese-pediatrica-padronizada", "quais-medidas-acompanhar-peso-estatura-pc-imc"],
  },
  {
    slug: "anamnese-pediatrica-padronizada",
    title: "Anamnese pediátrica padronizada: ganhe tempo sem engessar",
    description:
      "Como usar modelos de anamnese e exame físico na pediatria para registrar mais rápido, manter qualidade e personalizar só o que importa em cada criança.",
    category: "prontuario",
    keywords: [
      "anamnese pediátrica",
      "modelo de consulta pediatria",
      "prontuário padronizado",
      "template consulta pediatria",
    ],
    intro:
      "Digitar tudo do zero em toda consulta cansa e gera registros desiguais. Modelos bem feitos resolvem as duas coisas, desde que sejam editáveis.",
    sections: [
      s("O que é um bom modelo", [
        "Um bom modelo traz o texto mais comum para aquele tipo de consulta e deixa claro o que precisa ser trocado. Você parte de algo que já está 80% certo e edita o resto, em vez de começar em branco.",
      ]),
      s(
        "Por tipo de consulta",
        ["Faz sentido ter modelos separados:"],
        [
          "Puericultura por faixa etária.",
          "Doença aguda, como quadros respiratórios comuns.",
          "Retorno.",
          "Avaliação pré-vacinal.",
        ],
      ),
      s('Cuidado com o "copiar e colar"', [
        "O risco do modelo é o texto passar a ser repetido sem conferir. Se o registro diz que o exame foi normal e você não examinou aquele item, o documento deixa de refletir a consulta. O ideal é revisar cada trecho antes de salvar.",
      ]),
      s("Modelos que evoluem", [
        "Revise seus modelos a cada poucos meses. Retire o que você nunca usa e acrescente o que sempre digita à mão. Com o tempo, o modelo passa a representar o seu jeito de atender. Veja também [modelo de puericultura](/blog/modelo-de-prontuario-puericultura).",
      ]),
    ],
    faq: [
      {
        q: "Modelo padronizado compromete a qualidade do prontuário?",
        a: "Não, desde que você revise e edite cada consulta. A padronização garante estrutura e o registro continua refletindo o que foi avaliado.",
      },
      {
        q: "Posso criar meus próprios modelos?",
        a: "Em muitos sistemas sim, e isso costuma ser um recurso de planos mais completos. Confirme antes de contratar se você precisa de modelos próprios.",
      },
    ],
    cta: "O PediFlux traz modelos de consulta prontos para puericultura, doença aguda, retorno e vacina, todos editáveis antes de salvar.",
    related: ["modelo-de-prontuario-puericultura", "rotina-consultorio-pediatrico-organizada"],
  },
  {
    slug: "exames-e-documentos-no-prontuario-digital",
    title: "Exames e documentos no prontuário digital: como organizar",
    description:
      "Como organizar exames, laudos, receitas e atestados no prontuário digital da criança: categorias, nomes de arquivo e como compartilhar com a família.",
    category: "prontuario",
    keywords: [
      "exames prontuário digital",
      "organizar exames paciente",
      "anexar exames prontuário",
      "documentos médicos digitais",
    ],
    intro:
      "Exames espalhados em e-mail, WhatsApp e papel viram problema na próxima consulta. Um lugar único, ligado à ficha da criança, resolve.",
    sections: [
      s("Um lugar só, ligado à criança", [
        "O exame precisa viver dentro da ficha do paciente, não numa pasta genérica do computador. Assim, quando a criança volta, você abre o prontuário e o histórico está lá, na ordem certa.",
      ]),
      s(
        "Categorias simples ajudam",
        ["Separar por tipo facilita achar depois:"],
        ["Exame de sangue.", "Imagem.", "Laudo.", "Receita.", "Atestado.", "Outros."],
      ),
      s("Padronize o nome do arquivo", [
        '"Exame final final 2.pdf" não ajuda ninguém. Use um padrão como tipo e data, por exemplo "hemograma 2026-12". O nome certo poupa abrir cinco arquivos para achar o que você quer.',
      ]),
      s("Compartilhar com a família", [
        "Muitas famílias pedem o mesmo exame várias vezes porque perderam o arquivo. Quando você consegue compartilhar o resultado por um canal seguro, esse pedido diminui. Veja [como enviar resultados de exames aos pais](/blog/como-enviar-resultado-de-exames-aos-pais) e [portal da família](/blog/portal-da-familia-o-que-e-e-vantagens).",
        "Ao enviar qualquer documento, confira para qual criança está enviando. Leia [LGPD no consultório](/blog/lgpd-consultorio-pediatrico-guia-pratico).",
      ]),
    ],
    faq: [
      {
        q: "Que formatos de arquivo são melhores?",
        a: "PDF para laudos e documentos, e imagem (JPG ou PNG) para fotos e exames de imagem. Confira também o limite de tamanho do seu sistema.",
      },
      {
        q: "Posso guardar exames no WhatsApp do consultório?",
        a: "É arriscado. O WhatsApp mistura conversas e não organiza por paciente. Guarde no prontuário e use o aplicativo só para avisar.",
      },
    ],
    cta: "No PediFlux você anexa PDF e imagens (até 20 MB por arquivo) à ficha da criança, separados por categoria, em armazenamento privado.",
    related: ["como-enviar-resultado-de-exames-aos-pais", "backup-e-seguranca-prontuario-digital"],
  },
  {
    slug: "prontuario-papel-para-digital-migracao",
    title: "Do prontuário em papel para o digital: guia de migração",
    description:
      "Como migrar do prontuário em papel para o digital sem travar o consultório: o que digitalizar primeiro, como cadastrar pacientes e quando abandonar o papel.",
    category: "prontuario",
    keywords: [
      "migrar prontuário papel digital",
      "digitalizar prontuário",
      "prontuário eletrônico implantação",
    ],
    intro:
      "A migração para o digital assusta pela quantidade de fichas. O segredo é não tentar migrar tudo de uma vez.",
    sections: [
      so(
        "Em quatro passos",
        ["Uma ordem que costuma funcionar bem:"],
        [
          "Defina uma data de virada: a partir de hoje, toda consulta nova entra no sistema.",
          "Cadastre primeiro os pacientes ativos, os que voltam com frequência.",
          "Traga o histórico antigo sob demanda: quando a criança voltar, você registra o essencial.",
          "Mantenha o papel guardado até conferir as regras de guarda e digitalização.",
        ],
      ),
      s("Não precisa digitar tudo", [
        "Para a maioria das crianças, um resumo basta: dados de nascimento, alergias, medidas anteriores relevantes e condições importantes. Digitalizar o arquivo inteiro de quem não volta há anos é gasto de tempo sem retorno.",
      ]),
      s("Cuidado com o descarte do papel", [
        "A legislação brasileira regula a digitalização e a eliminação de prontuários, e as exigências de segurança dependem de como o documento foi digitalizado e guardado. Antes de descartar qualquer papel, confira a regra em [prazo de guarda do prontuário](/blog/prazo-guarda-prontuario-20-anos) e em [certificação SBIS](/blog/certificacao-sbis-prontuario-eletronico).",
      ]),
      s("Treine a equipe", [
        "A virada falha quando só uma pessoa sabe usar o sistema. Reserve uma tarde para praticar com pacientes de teste e deixe um pequeno roteiro de passos por escrito. Mais em [como implantar um sistema em 7 dias](/blog/como-implantar-sistema-no-consultorio-em-7-dias).",
      ]),
    ],
    faq: [
      {
        q: "Preciso digitalizar todos os prontuários antigos?",
        a: "Não. Muitos consultórios mantêm o papel guardado e digitalizam só o que for necessário, quando o paciente retorna.",
      },
      {
        q: "Quanto tempo leva a migração?",
        a: "Para o dia a dia, a virada pode ser imediata. O histórico antigo entra aos poucos, conforme as crianças voltam.",
      },
    ],
    cta: "Com o PediFlux você pode cadastrar a família e a criança em poucos campos e já usar a agenda e o prontuário na mesma tarde.",
    related: ["como-implantar-sistema-no-consultorio-em-7-dias", "prazo-guarda-prontuario-20-anos"],
  },
  {
    slug: "backup-e-seguranca-prontuario-digital",
    title: "Backup e segurança do prontuário digital: o essencial",
    description:
      "Senhas, controle de acesso, backup e dispositivos: o essencial para proteger o prontuário digital da criança no consultório pediátrico, sem complicação técnica.",
    category: "prontuario",
    keywords: [
      "segurança prontuário digital",
      "backup prontuário",
      "proteger dados pacientes",
      "segurança consultório",
    ],
    intro:
      "Prontuário digital concentra dados sensíveis de crianças. Algumas práticas básicas, bem executadas, evitam a maioria dos problemas.",
    sections: [
      s("Senhas e acesso", [
        "Cada pessoa com seu usuário e uma senha forte e exclusiva. Nunca compartilhe login entre pessoas e nunca deixe a sessão aberta num computador usado por mais gente. Se o sistema oferecer verificação em duas etapas, ative.",
      ]),
      s("Quem vê o quê", [
        "Nem toda função precisa ver o prontuário clínico. A recepção precisa de agenda e dados de contato; o conteúdo clínico é do médico. Um sistema que permite separar acessos reduz riscos sem atrapalhar a rotina.",
      ]),
      s("Backup: a regra do 3-2-1", [
        "Uma boa referência é manter três cópias dos dados, em dois tipos de mídia diferentes, com uma cópia fora do local principal. Se o seu sistema é online, pergunte ao fornecedor como o backup é feito, com que frequência e como restaurar.",
      ]),
      s("Cuidados com dispositivos e rede", [
        "Mantenha o computador e o celular atualizados, use antivírus, evite redes de Wi-Fi públicas para acessar o prontuário e ative bloqueio de tela. Perda ou roubo de aparelho é uma das causas mais comuns de vazamento. Veja [LGPD no consultório pediátrico](/blog/lgpd-consultorio-pediatrico-guia-pratico).",
      ]),
    ],
    faq: [
      {
        q: "Prontuário na nuvem é seguro?",
        a: "Pode ser, se o fornecedor usar conexão segura, controle de acesso e isolamento entre clientes. Pergunte como funcionam essas proteções e como é feito o backup.",
      },
      {
        q: "Posso usar planilha para guardar dados de pacientes?",
        a: "É arriscado. Planilhas dificultam controle de acesso e histórico, e arquivos soltos são fáceis de vazar ou perder.",
      },
    ],
    cta: "No PediFlux, os dados de cada consultório ficam isolados dos demais, e o acesso exige login individual.",
    related: [
      "lgpd-consultorio-pediatrico-guia-pratico",
      "certificacao-sbis-prontuario-eletronico",
    ],
  },
];
