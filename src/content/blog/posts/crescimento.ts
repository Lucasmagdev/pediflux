import { s, type Post } from "../types";

export const crescimento: Post[] = [
  {
    slug: "curva-de-crescimento-oms-o-que-e",
    title: "Curva de crescimento da OMS: o que é e como usar",
    description:
      "O que são as curvas de crescimento da OMS, como funcionam percentil e escore Z e como usá-las na consulta pediátrica para acompanhar peso, estatura e perímetro cefálico.",
    category: "crescimento",
    keywords: [
      "curva de crescimento OMS",
      "curvas de crescimento pediatria",
      "gráfico de crescimento criança",
      "percentil OMS",
    ],
    intro:
      "A curva de crescimento transforma números soltos (peso, estatura, perímetro cefálico) em uma trajetória. É a ferramenta que mostra, ao longo do tempo, como a criança está crescendo em relação a uma referência.",
    sections: [
      s("O que a curva mostra", [
        "Cada ponto do gráfico é uma medida da criança numa certa idade. As linhas de fundo representam a distribuição de crianças da referência: a mediana no meio e linhas de percentil acima e abaixo. A leitura mais útil não é um ponto isolado, e sim o caminho que os pontos fazem de uma consulta para a outra.",
      ]),
      s("De onde vêm as curvas da OMS", [
        "Para crianças de 0 a 5 anos, a OMS publicou em 2006 os Padrões de Crescimento, construídos com crianças de diferentes países, amamentadas e criadas em condições favoráveis. Para 5 a 19 anos, usa-se a Referência de 2007. Entenda a diferença em [curvas de 0 a 5 anos e de 5 a 19 anos](/blog/curvas-oms-0-a-5-anos-e-5-a-19-anos).",
      ]),
      s(
        "Quais indicadores existem",
        ["Os mais usados na rotina:"],
        [
          "Peso para a idade.",
          "Comprimento ou estatura para a idade.",
          "Perímetro cefálico para a idade (primeiros anos).",
          "IMC para a idade.",
        ],
      ),
      s("O que a curva não faz", [
        "A curva não faz diagnóstico. Ela organiza a informação e chama atenção para mudanças, mas a interpretação depende de contexto: histórico familiar, alimentação, doenças, prematuridade. Quem interpreta é o pediatra. Veja [percentil ou escore Z](/blog/percentil-ou-escore-z-qual-usar).",
      ]),
    ],
    faq: [
      {
        q: "Todo pediatra precisa usar as curvas da OMS?",
        a: "As curvas da OMS são a referência adotada pelo Ministério da Saúde e por sociedades de pediatria no Brasil, e fazem parte da rotina de puericultura. Cada serviço segue o protocolo que adota.",
      },
      {
        q: "Plotar a curva à mão ou no sistema dá o mesmo resultado?",
        a: "O resultado é equivalente, mas o sistema calcula na hora, evita erro de leitura e guarda toda a série de medidas sem esforço.",
      },
    ],
    cta: "O PediFlux calcula e desenha a curva automaticamente a cada medida registrada (peso, estatura, perímetro cefálico e IMC), usando os dados oficiais da OMS.",
    related: ["percentil-ou-escore-z-qual-usar", "quais-medidas-acompanhar-peso-estatura-pc-imc"],
  },
  {
    slug: "percentil-ou-escore-z-qual-usar",
    title: "Percentil ou escore Z: qual usar na consulta?",
    description:
      "Percentil e escore Z descrevem a mesma medida de jeitos diferentes. Entenda a diferença, quando cada um é mais útil e como falar disso com a família.",
    category: "crescimento",
    keywords: [
      "percentil ou escore Z",
      "escore Z pediatria",
      "percentil criança",
      "z-score crescimento",
    ],
    intro:
      "Os dois dizem onde a medida da criança está em relação à referência. Mudam a escala e a forma de comunicar.",
    sections: [
      s("O que é percentil", [
        "O percentil diz qual a posição da criança num grupo de cem. Estar no percentil 15 significa que, em cem crianças da mesma idade e sexo na referência, cerca de quinze têm valor menor e oitenta e cinco têm valor maior. É fácil de explicar para as famílias.",
      ]),
      s("O que é escore Z", [
        "O escore Z conta quantos desvios-padrão a medida está acima ou abaixo da mediana. Zero é a mediana. Valores positivos estão acima e negativos, abaixo. Tem uma vantagem importante: funciona bem nos extremos, onde os percentis perdem resolução (por exemplo, abaixo do percentil 3 ou acima do 97).",
      ]),
      s(
        "Quando usar cada um",
        ["Na prática, os dois convivem:"],
        [
          "**Percentil:** conversa com a família e leitura rápida do gráfico.",
          "**Escore Z:** acompanhamento fino, comparações entre indicadores e valores nos extremos.",
        ],
      ),
      s("Cuidado com a leitura", [
        "Nenhum dos dois, sozinho, é um diagnóstico. Um percentil baixo em uma criança com pais de estatura menor pode ser normal para ela. O mais informativo costuma ser a trajetória ao longo do tempo. Leia [queda de percentil: quando investigar](/blog/queda-de-percentil-quando-investigar).",
      ]),
    ],
    faq: [
      {
        q: "Percentil 50 é o ideal?",
        a: "Não. A mediana é só o ponto central da referência. Crianças saudáveis se distribuem acima e abaixo dela. O que interessa é o ritmo de crescimento de cada criança.",
      },
      {
        q: "O escore Z e o percentil são convertíveis?",
        a: "Sim. Dado um escore Z, é possível calcular o percentil correspondente, e vice-versa. Um sistema faz essa conversão para você.",
      },
    ],
    cta: "O PediFlux mostra para cada medida o percentil e o escore Z calculados a partir da referência da OMS.",
    related: ["curva-de-crescimento-oms-o-que-e", "como-explicar-curva-de-crescimento-aos-pais"],
  },
  {
    slug: "idade-corrigida-prematuros-curva",
    title: "Idade corrigida em prematuros: como usar na curva",
    description:
      "Como calcular a idade corrigida de bebês prematuros e usá-la nas curvas de crescimento, até quando corrigir e o que muda na leitura do percentil.",
    category: "crescimento",
    keywords: [
      "idade corrigida prematuro",
      "curva de crescimento prematuro",
      "correção idade gestacional",
      "bebê prematuro percentil",
    ],
    intro:
      "Um bebê que nasceu antes do tempo teve menos semanas para crescer. Comparar a idade cronológica dele com a de um bebê nascido a termo pode dar a impressão de atraso que não existe.",
    sections: [
      s("Como calcular a idade corrigida", [
        "A ideia é descontar da idade cronológica as semanas que faltaram para completar 40 semanas de gestação. Um bebê nascido com 32 semanas, por exemplo, nasceu oito semanas antes do termo, então a idade corrigida dele é a idade cronológica menos oito semanas.",
        "Na curva, o ponto é plotado na idade corrigida, e não na cronológica.",
      ]),
      s("Até quando corrigir", [
        "É prática comum corrigir a idade nos primeiros anos de vida, em geral até os 24 meses. A partir daí, a diferença de poucas semanas passa a pesar pouco e a idade cronológica costuma ser usada. Alguns serviços adotam outros limites, e o seu protocolo prevalece.",
      ]),
      s("O que muda na leitura", [
        "Sem a correção, a criança prematura costuma aparecer abaixo do esperado nos primeiros meses. Com ela, a comparação fica mais justa. Registrar a idade gestacional no nascimento é a condição para o cálculo ser possível.",
      ]),
      s("Curvas específicas para prematuros", [
        "Alguns serviços acompanham prematuros com curvas próprias, como as do Intergrowth-21st, especialmente nas primeiras semanas. Isso depende do protocolo local e da condição do bebê. Em qualquer caso, a interpretação é clínica. Mais em [curvas da OMS: o que são](/blog/curva-de-crescimento-oms-o-que-e).",
      ]),
    ],
    faq: [
      {
        q: "Corrijo a idade para qualquer prematuro?",
        a: "A prática mais comum é corrigir para os nascidos antes de 37 semanas. Nascimentos muito próximos do termo costumam ter pouca diferença, e o seu protocolo define o que adotar.",
      },
      {
        q: "A idade gestacional precisa estar no cadastro?",
        a: "Sim. Sem ela, o sistema não consegue calcular a idade corrigida. Registre no primeiro atendimento.",
      },
    ],
    cta: "O PediFlux guarda a idade gestacional no cadastro e, para prematuros (menos de 37 semanas), corrige a idade na curva automaticamente até os 24 meses.",
    related: ["curva-de-crescimento-oms-o-que-e", "queda-de-percentil-quando-investigar"],
  },
  {
    slug: "quais-medidas-acompanhar-peso-estatura-pc-imc",
    title: "Quais medidas acompanhar: peso, estatura, PC e IMC",
    description:
      "Peso, estatura (ou comprimento), perímetro cefálico e IMC: o que cada medida mostra, quando medir e os cuidados para a medida entrar certa na curva.",
    category: "crescimento",
    keywords: [
      "medidas antropométricas criança",
      "peso estatura perímetro cefálico",
      "IMC criança",
      "antropometria pediatria",
    ],
    intro:
      "As quatro medidas contam histórias diferentes. Medir bem é metade do trabalho: uma curva só é confiável se a medida que entrou nela estiver certa.",
    sections: [
      s("Peso", [
        "Reflete o estado nutricional recente e responde rápido a mudanças. É uma medida central nos primeiros anos. Como referência, a OMS oferece peso para a idade até os 10 anos; depois disso, o IMC e a estatura são os indicadores recomendados.",
      ]),
      s("Comprimento e estatura", [
        "Mostra o crescimento linear, mais estável e que responde mais devagar. Até cerca dos 2 anos mede-se deitado (comprimento); depois, em pé (estatura). Medir da forma errada para a idade altera o resultado em aproximadamente 0,7 cm, o que desloca o ponto na curva.",
      ]),
      s("Perímetro cefálico", [
        "Acompanha o crescimento do crânio nos primeiros anos. A referência da OMS cobre de 0 a 5 anos. Medir com fita no ponto correto e repetir a medida se houver dúvida evita erros pequenos que viram grandes na curva.",
      ]),
      s("IMC", [
        "Relaciona peso e estatura e ganha relevância conforme a criança cresce. Tem curvas próprias por idade e sexo. É importante olhar sempre a evolução, não só um número isolado. Veja [percentil ou escore Z](/blog/percentil-ou-escore-z-qual-usar).",
      ]),
      s("Cuidados de medição", [
        "Use equipamentos calibrados, mesma técnica e, sempre que possível, condições parecidas entre as consultas (sem roupa pesada, por exemplo). Registre no mesmo dia da consulta. Dados bem coletados valem mais do que gráficos bonitos.",
      ]),
    ],
    faq: [
      {
        q: "Devo medir tudo em toda consulta?",
        a: "Na puericultura, a prática comum é registrar peso e comprimento ou estatura, e o perímetro cefálico nos primeiros anos. O seu protocolo define a frequência e o que mais acompanhar.",
      },
      {
        q: "Com quantos anos começo a olhar o IMC?",
        a: "A curva de IMC da OMS existe desde os primeiros anos, mas sua relevância clínica aumenta com a idade. Siga o protocolo que você adota.",
      },
    ],
    cta: "O PediFlux registra peso, estatura, perímetro cefálico e IMC (calculado sozinho) e mostra cada indicador em curvas próprias.",
    related: [
      "curva-de-crescimento-oms-o-que-e",
      "como-registrar-sinais-vitais-na-consulta-pediatrica",
    ],
  },
  {
    slug: "queda-de-percentil-quando-investigar",
    title: "Queda de percentil: quando prestar atenção",
    description:
      "Mudar de canal de crescimento nem sempre é problema, mas é um sinal de atenção. Veja como interpretar a trajetória na curva e quando aprofundar a avaliação.",
    category: "crescimento",
    keywords: [
      "queda de percentil",
      "mudança de canal de crescimento",
      "crescimento criança desaceleração",
      "interpretar curva",
    ],
    intro:
      "Uma criança que sempre esteve no percentil 50 e aparece no 15 na consulta seguinte desperta atenção. A pergunta certa é o que mudou, não só quanto caiu.",
    sections: [
      s("A trajetória importa mais que o ponto", [
        "Cada criança tem o seu canal de crescimento. Seguir a trajetória ao longo do tempo é mais informativo do que um valor isolado. Cruzar linhas de percentil para baixo, de forma consistente, é um sinal para olhar com mais cuidado.",
      ]),
      s("Antes de se preocupar, confira a medida", [
        'Muitas quedas são erro de medição ou de registro. Balança descalibrada, medida em posição errada, idade calculada de forma incorreta ou idade corrigida esquecida em prematuros explicam boa parte dos "saltos". Repita a medida se houver dúvida.',
      ]),
      s(
        "Fatores que entram na avaliação",
        ["A interpretação clínica considera o contexto:"],
        [
          "Alimentação e história recente de doenças.",
          "Estatura dos pais e padrão familiar de crescimento.",
          "Prematuridade e peso ao nascer.",
          "Fase de crescimento, já que alguns momentos têm mudanças naturais de ritmo.",
        ],
      ),
      s("O papel do sistema", [
        "Um sistema não diagnostica, mas pode chamar atenção na hora certa, mostrando a mudança de canal entre consultas. Isso poupa a comparação visual de gráficos e reduz o risco de a mudança passar despercebida. A decisão do que investigar e como é sempre do pediatra. Leia [idade corrigida em prematuros](/blog/idade-corrigida-prematuros-curva).",
      ]),
    ],
    faq: [
      {
        q: "Toda queda de percentil é preocupante?",
        a: "Não. Pode ser variação de medida, fase de crescimento ou padrão familiar. Cabe ao pediatra avaliar o contexto antes de qualquer conclusão.",
      },
      {
        q: "Quantas consultas preciso comparar?",
        a: "Quanto mais pontos, melhor a leitura da trajetória. Um ponto isolado diz pouco, e uma série de medidas mostra a tendência.",
      },
    ],
    cta: "O PediFlux sinaliza quando a última medida cai abaixo do percentil 3, passa do 97 ou desce de canal em relação às consultas anteriores, para você avaliar.",
    related: ["percentil-ou-escore-z-qual-usar", "como-explicar-curva-de-crescimento-aos-pais"],
  },
  {
    slug: "curvas-oms-0-a-5-anos-e-5-a-19-anos",
    title: "Curvas da OMS: 0 a 5 anos e 5 a 19 anos, qual a diferença",
    description:
      "Padrões de Crescimento da OMS (0 a 5 anos) e Referência de 2007 (5 a 19 anos): como foram construídos, o que muda na interpretação e quais indicadores existem em cada faixa.",
    category: "crescimento",
    keywords: [
      "padrão de crescimento OMS 2006",
      "referência OMS 2007",
      "curvas OMS 5 a 19 anos",
      "curvas OMS 0 a 5 anos",
    ],
    intro:
      "A OMS tem duas bases diferentes de curvas, uma para a primeira infância e outra para a idade escolar e adolescência. Entender a diferença evita leituras erradas na transição entre elas.",
    sections: [
      s("0 a 5 anos: Padrões de Crescimento (2006)", [
        "Foram construídos acompanhando crianças saudáveis de diferentes países, amamentadas e em ambientes favoráveis. Por isso são chamados de padrão: descrevem como as crianças devem crescer em condições ideais, independentemente de onde vivem.",
      ]),
      s("5 a 19 anos: Referência (2007)", [
        "Foi reconstruída a partir de dados populacionais anteriores e ajustada para se alinhar aos padrões de 0 a 5 anos. É uma referência: descreve a distribuição de uma população, o que muda a forma de interpretar.",
      ]),
      s(
        "Indicadores disponíveis em cada faixa",
        ["Nem todo indicador existe nas duas faixas:"],
        [
          "Perímetro cefálico: referência da OMS de 0 a 5 anos.",
          "Peso para a idade: referência até os 10 anos na faixa de 5 a 19.",
          "Estatura para a idade e IMC para a idade: de 0 a 19 anos.",
        ],
      ),
      s("A transição aos 5 anos", [
        "Como são bases diferentes, pequenas diferenças na transição são esperadas. O que importa é acompanhar a trajetória e a consistência da medida. Mais em [curva de crescimento da OMS](/blog/curva-de-crescimento-oms-o-que-e).",
      ]),
    ],
    faq: [
      {
        q: "Por que o peso para a idade só vai até 10 anos?",
        a: "Porque, na adolescência, o peso reflete o estirão de crescimento e não distingue bem estatura de massa corporal. Por isso, a referência recomenda usar IMC e estatura depois dessa idade.",
      },
      {
        q: "A curva de perímetro cefálico vale para adolescentes?",
        a: "A referência da OMS cobre de 0 a 5 anos. Depois disso, a medida é interpretada de outra forma e conforme a necessidade clínica.",
      },
    ],
    cta: "O PediFlux usa os Padrões de Crescimento da OMS até os 5 anos e a Referência de 2007 de 5 a 19 anos, respeitando os limites de cada indicador.",
    related: ["curva-de-crescimento-oms-o-que-e", "quais-medidas-acompanhar-peso-estatura-pc-imc"],
  },
  {
    slug: "puericultura-o-que-e-e-como-organizar-retornos",
    title: "Puericultura: o que é e como organizar os retornos",
    description:
      "Puericultura é o acompanhamento da criança saudável. Veja o que acontece em cada consulta e como garantir que os retornos realmente aconteçam.",
    category: "crescimento",
    keywords: [
      "puericultura",
      "consulta de puericultura",
      "retorno puericultura",
      "acompanhamento criança saudável",
    ],
    intro:
      "A puericultura é o coração da pediatria ambulatorial: acompanhar a criança saudável para orientar, prevenir e perceber cedo qualquer desvio. Funciona quando os retornos acontecem.",
    sections: [
      s("O que é a consulta de puericultura", [
        "É a consulta de rotina, sem queixa aguda. Nela, você acompanha crescimento e desenvolvimento, confere a vacinação, orienta alimentação, sono e prevenção de acidentes e conversa com a família sobre dúvidas.",
      ]),
      s("A frequência segue um calendário", [
        "As consultas são mais frequentes nos primeiros meses e vão se espaçando com a idade. Existem calendários de referência, como o do Ministério da Saúde e o da Sociedade Brasileira de Pediatria, e cada consultório adota o que considera mais adequado.",
      ]),
      s("Por que os retornos se perdem", [
        'Quando a criança está bem, é fácil a família adiar a próxima consulta. Sem alguém lembrando, o retorno vira "um dia a gente marca". Esse é o maior ponto fraco da puericultura em consultório.',
      ]),
      s(
        "Como garantir o retorno",
        ["Três hábitos ajudam:"],
        [
          "Sair da consulta com a próxima data marcada ou, ao menos, com a janela de retorno anotada.",
          "Ter uma lista de crianças que estão chegando na época do retorno e ainda não têm consulta.",
          "Enviar um convite curto e simpático, com opção de resposta fácil.",
        ],
      ),
      s("Conecte com a mensagem certa", [
        "Veja modelos em [mensagem de retorno de puericultura](/blog/mensagem-de-retorno-puericultura-whatsapp) e a estrutura da consulta em [modelo de prontuário de puericultura](/blog/modelo-de-prontuario-puericultura).",
      ]),
    ],
    faq: [
      {
        q: "O que a família ganha com a puericultura?",
        a: "Orientação preventiva, acompanhamento do crescimento e do desenvolvimento e um espaço regular para tirar dúvidas, sem a pressão de uma doença.",
      },
      {
        q: "Como convencer famílias que só procuram quando a criança está doente?",
        a: "Mostrando valor concreto na consulta: a curva, as orientações e as dúvidas respondidas. Quem enxerga o benefício tende a voltar.",
      },
    ],
    cta: "O PediFlux guarda a data do próximo retorno de cada criança, mostra na tela inicial quantos retornos vencem nos próximos 30 dias e inclui um modelo de convite de retorno que você edita.",
    related: ["modelo-de-prontuario-puericultura", "mensagem-de-retorno-puericultura-whatsapp"],
  },
  {
    slug: "como-explicar-curva-de-crescimento-aos-pais",
    title: "Como explicar a curva de crescimento para os pais",
    description:
      "Frases e analogias simples para explicar percentil, curva e trajetória às famílias sem causar ansiedade nem confusão, com exemplos de linguagem para a consulta.",
    category: "crescimento",
    keywords: [
      "explicar curva de crescimento",
      "comunicar percentil aos pais",
      "curva de crescimento família",
      "comunicação pediatra",
    ],
    intro:
      "Para muitos pais, o percentil parece uma nota de prova. Quanto mais alto, melhor. Explicar bem a curva evita ansiedade desnecessária e fortalece o vínculo com o pediatra.",
    sections: [
      s("Comece desfazendo a ideia de nota", [
        'Diga logo no início: "O gráfico não é uma prova, não existe percentil melhor ou pior. Ele mostra o ritmo de crescimento do seu filho." Essa frase simples já tira muita tensão da conversa.',
      ]),
      s("Use uma imagem do dia a dia", [
        "Uma comparação que costuma funcionar: a curva é como um trilho. Cada criança tem o seu e o que importa é ela seguir o próprio caminho, não alcançar o trilho de outra.",
      ]),
      s("Fale em trajetória, não em número", [
        'Em vez de "ele está no percentil 15", prefira "ele vem crescendo de forma constante e bem dentro do que esperamos para a idade". Quando houver algo a acompanhar, explique o que você vai observar e quando vão se reencontrar, sem gerar medo.',
      ]),
      s("Mostre o gráfico", [
        "Ver a curva ajuda os pais a entender. Quando a família tem acesso ao gráfico depois, em casa, as conversas seguintes ficam mais fáceis e há menos buscas ansiosas na internet. Veja [portal da família](/blog/portal-da-familia-o-que-e-e-vantagens).",
        "Mais detalhes sobre as medidas em [percentil ou escore Z](/blog/percentil-ou-escore-z-qual-usar).",
      ]),
    ],
    faq: [
      {
        q: "O que dizer quando os pais ficam preocupados com um percentil baixo?",
        a: "Explique que o percentil descreve a posição, não o estado de saúde. Fale da trajetória da criança, do padrão familiar e do que você vai acompanhar nas próximas consultas.",
      },
      {
        q: "Devo mostrar o gráfico a todas as famílias?",
        a: "Em geral, vale a pena. Quando bem explicado, o gráfico reforça a confiança da família e ajuda a entender as orientações.",
      },
    ],
    cta: "No portal da família do PediFlux (planos Plus e Pro), os pais acompanham a curva de crescimento do filho em linguagem simples, sem jargão.",
    related: ["percentil-ou-escore-z-qual-usar", "portal-da-familia-o-que-e-e-vantagens"],
  },
];
