import { s, so, type Section } from "./types";

/** Seção prática extra de cada artigo (entra antes das perguntas frequentes). Artigos 26 a 50. */
export const EXTRAS_B: Record<string, Section[]> = {
  "quais-medidas-acompanhar-peso-estatura-pc-imc": [
    s(
      "Checklist de medição por consulta",
      ["Para o ponto entrar certo na curva, confira antes de anotar:"],
      [
        "A balança está zerada e a criança está sem roupa pesada ou com roupa sempre parecida?",
        "O comprimento foi medido deitado (até cerca de 2 anos) ou a estatura em pé (depois)?",
        "A fita do perímetro cefálico passou no ponto correto, e a medida foi repetida na dúvida?",
        "A data da medida é a da consulta e a idade foi calculada corretamente?",
      ],
    ),
  ],
  "queda-de-percentil-quando-investigar": [
    so(
      "Roteiro de conferência antes de investigar",
      ["Antes de concluir qualquer coisa, passe por estes passos:"],
      [
        "Repetir a medida e conferir o equipamento.",
        "Verificar se a idade, e a idade corrigida em prematuros, está correta.",
        "Comparar com mais de duas consultas anteriores, não só com a última.",
        "Considerar o contexto: doença recente, mudança de alimentação, padrão familiar.",
        "Só então decidir se é caso de acompanhar de perto ou de aprofundar a avaliação.",
      ],
    ),
  ],
  "curvas-oms-0-a-5-anos-e-5-a-19-anos": [
    s(
      "Resumo lado a lado",
      ["Para fixar a diferença:"],
      [
        "**0 a 5 anos:** padrão (como as crianças deveriam crescer), com peso, comprimento ou estatura, perímetro cefálico e IMC.",
        "**5 a 19 anos:** referência (como uma população cresceu), com estatura e IMC, e peso para a idade só até 10 anos.",
        "**Perímetro cefálico:** referência da OMS apenas na primeira faixa.",
        "**Transição aos 5 anos:** pequenas diferenças são esperadas, e o que vale é a trajetória.",
      ],
    ),
  ],
  "puericultura-o-que-e-e-como-organizar-retornos": [
    s(
      "Uma rotina semanal para não perder retornos",
      ["Reserve quinze minutos por semana para esta revisão:"],
      [
        "Listar as crianças cujo retorno vence nas próximas semanas.",
        "Separar as que já têm consulta marcada das que ainda não têm.",
        "Enviar o convite às que ainda não marcaram.",
        "Anotar quem não respondeu para um segundo contato.",
      ],
    ),
  ],
  "como-explicar-curva-de-crescimento-aos-pais": [
    s(
      "Três frases prontas para a consulta",
      ["Adapte ao seu jeito de falar:"],
      [
        '"Esse gráfico não é nota, ele mostra o caminho que o(a) [criança] está fazendo."',
        '"O que a gente observa é se ele(a) segue constante, e hoje está seguindo."',
        '"Se mudar alguma coisa, eu aviso e a gente acompanha junto, sem susto."',
      ],
    ),
  ],
  "lgpd-consultorio-pediatrico-guia-pratico": [
    so(
      "Mini plano de adequação em quatro semanas",
      ["Um caminho enxuto para sair do zero:"],
      [
        "**Semana 1:** mapear quais dados você coleta, onde ficam e quem acessa.",
        "**Semana 2:** ajustar acessos (um login por pessoa), senhas e dispositivos.",
        "**Semana 3:** escrever a política de privacidade e definir o canal para pedidos dos responsáveis.",
        "**Semana 4:** combinar o que fazer em caso de incidente e treinar a equipe.",
      ],
    ),
  ],
  "prazo-guarda-prontuario-20-anos": [
    s("Exemplo de contagem", [
      "Uma criança foi atendida entre 2024 e 2026, e o último registro no prontuário é de dezembro de 2026. O prazo mínimo de guarda de 20 anos termina em dezembro de 2046. Se ela voltar para uma consulta em 2030 e houver um novo registro, a contagem recomeça a partir dessa data.",
      "Por isso, um sistema que mantém o histórico acessível por décadas e permite exportar os dados é parte da decisão de escolha.",
    ]),
  ],
  "dados-de-criancas-lgpd-consentimento": [
    s(
      "Estrutura de uma autorização de uso de imagem",
      [
        "Se um dia você quiser usar imagem ou depoimento, a autorização precisa ser específica. Uma estrutura possível:",
      ],
      [
        "Quem autoriza: nome do responsável legal e da criança.",
        "O que será usado: foto, vídeo ou texto, descrito com clareza.",
        "Onde e para quê: canal exato e finalidade.",
        "Por quanto tempo, e como retirar a autorização.",
        "Data e assinatura, com cópia para o responsável.",
      ],
    ),
  ],
  "certificacao-sbis-prontuario-eletronico": [
    s(
      "Perguntas para o fornecedor sobre certificação",
      ["Leve esta lista à conversa:"],
      [
        "O sistema tem certificação SBIS? Em que nível e com que validade?",
        "Posso conferir o certificado na lista pública da SBIS?",
        "Se não tem, o que está previsto para a segurança e a guarda dos dados?",
        "O sistema permite exportar o prontuário em formato aberto?",
      ],
    ),
  ],
  "politica-de-privacidade-consultorio-estrutura": [
    s("Exemplo de trecho em linguagem simples", [
      '"Guardamos os dados do seu filho para atendê-lo, marcar consultas e cumprir as obrigações legais. Usamos um sistema na internet para guardar o prontuário. Só a equipe do consultório acessa essas informações. Se quiser saber o que guardamos ou pedir uma correção, fale com a gente pelo [canal]."',
      "Perceba o tom: frases curtas, sem termos jurídicos, e dizendo exatamente o que o consultório faz.",
    ]),
  ],
  "lembrete-de-consulta-whatsapp-modelos": [
    s(
      "Quando usar cada modelo",
      ["Nem todo modelo serve para toda situação:"],
      [
        "**Clássico:** consultas de rotina com antecedência de um dia.",
        "**Resposta fácil:** quando você quer reduzir o vai e vem de mensagens.",
        "**No dia:** para quem costuma esquecer ou chegar atrasado.",
        "**Com preparo:** primeira consulta ou consulta que exige documentos.",
        "**Sem confirmação:** quando a família ainda não respondeu e o horário é disputado.",
      ],
    ),
  ],
  "portal-da-familia-o-que-e-e-vantagens": [
    so(
      "Como apresentar o portal às famílias",
      ["O uso depende de como a ideia é apresentada:"],
      [
        'Explique em uma frase: "aqui você vê as próximas consultas, a curva de crescimento e os exames".',
        "Envie o link na primeira consulta, com uma mensagem curta de boas-vindas.",
        "Oriente a salvar o link na tela inicial do celular.",
        "Lembre, na consulta seguinte, que o gráfico novo já está lá.",
      ],
    ),
  ],
  "como-enviar-resultado-de-exames-aos-pais": [
    so(
      "Roteiro rápido antes de enviar",
      ["Cinco verificações de poucos segundos:"],
      [
        "O nome da criança no documento confere com o do cadastro?",
        "O contato é mesmo do responsável legal?",
        "O resultado precisa de explicação antes de ser enviado?",
        "O arquivo está salvo na ficha da criança?",
        "A mensagem é um aviso simples, sem dados clínicos?",
      ],
    ),
  ],
  "mensagem-de-retorno-puericultura-whatsapp": [
    s(
      "Cronograma de convites",
      ["Uma sequência simples, sem insistir demais:"],
      [
        "**Quatro semanas antes:** convite com o link de agendamento.",
        "**Duas semanas antes:** lembrete curto para quem não respondeu.",
        "**Na semana do retorno:** última mensagem, perguntando se há algo que dificulta marcar.",
        "**Depois disso:** respeitar o silêncio e tentar de novo na próxima consulta.",
      ],
    ),
  ],
  "whatsapp-do-consultorio-limites-e-boas-praticas": [
    s("Exemplo de mensagem automática fora do horário", [
      '"Olá! Aqui é o consultório da [nome]. Recebi sua mensagem e respondo de segunda a sexta, das [hora] às [hora]. Para marcar consulta, use este link: [link]. Em caso de urgência, procure o pronto atendimento mais próximo."',
      "O texto diz quando você responde, entrega um atalho útil (o link) e deixa clara a regra de urgência, tudo em quatro linhas.",
    ]),
  ],
  "como-fidelizar-familias-no-consultorio-pediatrico": [
    s(
      "Cinco gestos pequenos que contam",
      ["Nenhum deles custa dinheiro:"],
      [
        "Chamar a criança pelo nome logo no início da consulta.",
        "Anotar algo pessoal (o irmão que nasceu, a escola nova) e retomar na vez seguinte.",
        "Sair da consulta já com a próxima data combinada.",
        "Responder as mensagens dentro do prazo que você prometeu.",
        'Perguntar no final: "ficou alguma dúvida?".',
      ],
    ),
  ],
  "como-escolher-sistema-para-pediatra": [
    s(
      "Uma tabela de decisão simples",
      ["Dê nota de 0 a 5 a cada sistema que você testar:"],
      [
        "Curvas de crescimento e idade corrigida.",
        "Facilidade de uso na hora da consulta.",
        "Agenda e agendamento pelas famílias.",
        "Segurança, backup e exportação de dados.",
        "Suporte e transparência sobre o que o sistema não faz.",
        "Custo total ao longo de doze meses.",
      ],
    ),
  ],
  "sistema-especifico-para-pediatria-ou-generico": [
    s(
      "Quando cada tipo faz mais sentido",
      ["Uma regra prática de decisão:"],
      [
        "**Específico para pediatria:** consultório pediátrico que quer simplicidade e já ter curvas, modelos e famílias prontos.",
        "**Genérico:** clínica com várias especialidades, que precisa de convênios e de módulos administrativos amplos.",
        "**Os dois:** alguns consultórios usam um sistema específico no atendimento e outra ferramenta para o financeiro.",
      ],
    ),
  ],
  "quanto-custa-sistema-para-consultorio": [
    s("Como calcular o custo de doze meses", [
      "Some a mensalidade vezes doze, a taxa de implantação, o treinamento, os módulos opcionais que você realmente vai usar e qualquer cobrança extra por usuário ou por armazenamento. Divida o total por doze para ver o custo mensal real.",
      "Compare esse número entre os sistemas, não o preço de vitrine. Depois, pergunte o que cada um entrega por esse valor: se faltar um recurso essencial, some o custo da ferramenta que você vai precisar para compensar.",
    ]),
  ],
  "como-implantar-sistema-no-consultorio-em-7-dias": [
    s(
      "Sinais de que a implantação está dando certo",
      ["Ao final da primeira semana, confira:"],
      [
        "Toda consulta nova está sendo registrada no sistema.",
        "A agenda do dia é aberta primeiro no sistema, e não em outro lugar.",
        "A equipe sabe resolver sozinha as três tarefas mais comuns.",
        "As famílias conseguem usar o link de agendamento sem ajuda.",
      ],
    ),
  ],
  "perguntas-para-fazer-antes-de-contratar-software-medico": [
    s(
      "Como pontuar as respostas",
      ["Para comparar fornecedores de forma justa:"],
      [
        "**Respondeu com clareza e deu exemplos:** ponto cheio.",
        "**Respondeu em parte ou prometeu para depois:** meio ponto.",
        "**Desviou ou não soube responder:** zero, e vale insistir por escrito.",
        "**Admitiu uma limitação com honestidade:** conta a favor, porque mostra transparência.",
      ],
    ),
  ],
  "marketing-medico-etico-pediatria": [
    s(
      "Ideias de conteúdo útil e dentro das normas",
      ["Alguns formatos que costumam funcionar sem esbarrar em problemas:"],
      [
        "Explicações de rotina, como a importância da puericultura.",
        "Respostas às perguntas que as famílias mais fazem na consulta.",
        "Bastidores do consultório que não exponham pacientes.",
        "Orientações de prevenção baseadas em fontes oficiais, sempre citadas.",
      ],
    ),
  ],
  "google-meu-negocio-para-pediatra": [
    s(
      "Checklist de um perfil completo",
      ["Confira item por item:"],
      [
        "Nome, categoria, endereço e telefone corretos.",
        "Horários, inclusive de feriados, atualizados.",
        "Link do site e link de agendamento.",
        "Descrição curta e clara do que você faz.",
        "Pelo menos algumas fotos do consultório, sem pacientes.",
        "Resposta cordial às avaliações recebidas.",
      ],
    ),
  ],
  "como-captar-pacientes-sem-anuncios-pediatria": [
    so(
      "Plano simples de 90 dias",
      ["Sem gastar com anúncios, um caminho possível:"],
      [
        "**Mês 1:** completar o perfil do Google e testar o link de agendamento.",
        "**Mês 2:** publicar conteúdo útil quinzenalmente e organizar o retorno das famílias atuais.",
        "**Mês 3:** marcar uma conversa em escola ou creche e conversar com profissionais parceiros.",
        "**Ao final:** olhar de onde vieram os novos pacientes e repetir o que funcionou.",
      ],
    ),
  ],
  "ia-na-pediatria-o-que-pode-ajudar-na-gestao": [
    s("Exemplo de uso seguro, sem dados de pacientes", [
      "Peça a uma ferramenta de IA para escrever o rascunho de uma mensagem de boas-vindas para novas famílias, usando só informações do consultório (nome, horários, link de agendamento). Leia, corrija e adapte ao seu tom antes de usar.",
      "Repare no que ficou de fora: nenhum nome de criança, nenhum dado de saúde. Esse é o limite seguro para ferramentas públicas de IA, e o jeito de ganhar tempo sem criar risco.",
    ]),
  ],
};
