import { s, so, type Section } from "./types";

/** Seção prática extra de cada artigo (entra antes das perguntas frequentes). Artigos 1 a 25. */
export const EXTRAS_A: Record<string, Section[]> = {
  "como-abrir-consultorio-pediatrico": [
    s(
      "Erros comuns de quem está abrindo",
      [
        "Alguns tropeços se repetem em quase todo consultório novo. Conhecê-los de antemão economiza dinheiro e noites mal dormidas:",
      ],
      [
        "Gastar muito em decoração e equipamento antes de ter o primeiro paciente.",
        "Misturar as contas pessoais com as do consultório, o que complica o controle e o imposto.",
        "Não definir a duração de cada tipo de consulta, e viver com a agenda atrasada.",
        'Deixar o sistema de prontuário para "depois que estiver rodando".',
        "Esquecer de cadastrar o endereço correto e os horários no Google, onde as famílias procuram.",
      ],
    ),
  ],
  "rotina-consultorio-pediatrico-organizada": [
    so(
      "Exemplo de um dia bem organizado",
      [
        "Como ilustração (ajuste os horários à sua realidade), um dia de consultório pode seguir esta ordem:",
      ],
      [
        "Chegada: olhar a agenda, os pedidos pendentes e o que precisa de atenção especial.",
        "Primeiro turno: atender, atualizando o status de cada paciente e registrando logo após a consulta.",
        "Intervalo: responder mensagens em bloco e devolver ligações.",
        "Segundo turno: mesma rotina, com um horário curto livre para encaixes.",
        "Fechamento: marcar faltas, enviar lembretes do dia seguinte e anotar pendências.",
      ],
    ),
  ],
  "consultorio-pediatrico-sem-secretaria": [
    s(
      "O mínimo de mensagens automáticas para começar",
      ["Quatro textos prontos já resolvem a maior parte do vai e vem. Escreva com a sua voz:"],
      [
        "**Boas-vindas:** quem você é, como marcar (com o link) e o horário em que responde.",
        '**Fora do horário:** "Recebi sua mensagem e respondo amanhã a partir das 8h. Em caso de urgência, procure o pronto atendimento."',
        "**Confirmação:** dia, hora, endereço e como remarcar.",
        "**Pós-consulta:** agradecimento curto e a data do próximo retorno, quando houver.",
      ],
    ),
  ],
  "quanto-tempo-reservar-consulta-pediatrica": [
    s("Um exemplo ilustrativo de turno", [
      "Imagine um turno de quatro horas, com consultas de 30 minutos. Cabem oito atendimentos. Se você reservar um horário curto livre no meio para encaixes, são sete consultas marcadas e uma folga planejada. Esse pequeno espaço costuma custar menos do que o atraso acumulado de um turno sem folga.",
      "O exemplo é só uma conta de referência. O que vale é você medir o seu tempo real por duas semanas e montar o seu desenho de turno em cima dele.",
    ]),
  ],
  "indicadores-consultorio-pediatrico": [
    s("Exemplo de cálculo com números simples", [
      "**Taxa de faltas:** se em uma semana havia 40 pacientes agendados e 4 faltaram, a taxa é de 4 dividido por 40, ou seja, 10%.",
      "**Ocupação da agenda:** se havia 50 horários disponíveis e 40 foram preenchidos, a ocupação é de 80%.",
      "**Retornos agendados:** se 20 crianças estavam na época do retorno de puericultura e 14 já têm consulta marcada, a taxa é de 70%.",
      "Anote esses três números toda sexta-feira. Em um mês, você enxerga a tendência sem precisar de nenhum painel sofisticado.",
    ]),
  ],
  "como-atender-irmaos-no-mesmo-horario": [
    s(
      "Roteiro para a hora de marcar",
      ["Quem atende o telefone ou a mensagem pode seguir um roteiro curto, que evita retrabalho:"],
      [
        "Perguntar se há outro filho que também precisa de consulta ou de retorno.",
        "Oferecer horários em sequência e combinar quem entra primeiro.",
        "Confirmar o nome completo e a data de nascimento de cada criança.",
        "Avisar o tempo total estimado, para a família se programar.",
        "Registrar tudo no nome da criança certa.",
      ],
    ),
  ],
  "pediatra-solo-ou-clinica-o-que-muda-na-gestao": [
    s(
      "Perguntas para decidir o formato",
      ["Antes de crescer, responda com honestidade:"],
      [
        "Tenho demanda para ocupar uma segunda agenda sem diluir a qualidade?",
        "Quero gerenciar pessoas, escalas e conflitos, ou prefiro focar em atender?",
        "Meu sistema atual acompanha esse crescimento sem trocar tudo?",
        "Como vou manter o mesmo padrão de atendimento com outro profissional?",
      ],
    ),
  ],
  "checklist-fechamento-do-dia-consultorio": [
    s("Versão de cinco minutos para quem atende sozinho", [
      "Se você não tem recepção, reduza o checklist ao essencial: atualizar os status do dia, fechar os prontuários pendentes, responder os pedidos de agendamento e enviar os lembretes de amanhã. Faça sempre na mesma ordem e no mesmo horário, até virar automático.",
      "O ganho aparece no dia seguinte: você abre a agenda já sabendo o que esperar, sem correr atrás do que ficou para trás.",
    ]),
  ],
  "como-reduzir-faltas-consulta-pediatrica": [
    so(
      "Plano de 30 dias para reduzir faltas",
      ["Mudar tudo de uma vez não funciona. Experimente por etapas:"],
      [
        "**Semana 1:** meça a taxa de faltas atual e anote os motivos que as famílias dão.",
        "**Semana 2:** comece a enviar o lembrete de um dia antes, com resposta fácil.",
        "**Semana 3:** facilite a remarcação e teste um segundo aviso no dia da consulta.",
        "**Semana 4:** meça de novo e compare. Mantenha o que funcionou e descarte o resto.",
      ],
    ),
  ],
  "agenda-online-pediatria-como-funciona": [
    s(
      "Erros comuns ao começar com agenda online",
      ["A tecnologia ajuda, mas alguns detalhes de configuração fazem toda a diferença:"],
      [
        "Esquecer de bloquear almoço, plantões e folgas, e receber pedidos para horários impossíveis.",
        "Deixar a duração da consulta em um valor que não é o seu.",
        "Demorar a responder os pedidos, o que transmite descaso.",
        "Não testar o fluxo como se fosse uma família antes de divulgar o link.",
      ],
    ),
  ],
  "encaixe-de-consultas-pediatria": [
    s("Exemplo de resposta para um pedido de encaixe", [
      '"Oi, [responsável]! Entendi que o(a) [criança] está com [sintoma] desde [quando]. Consigo encaixar hoje às [hora]. Se piorar antes disso, ou se aparecer algum sinal de alerta, procure o pronto atendimento. Posso confirmar o horário?"',
      "A mensagem é curta, mostra que você leu o que a família disse, oferece uma solução concreta e deixa claro o que fazer em caso de piora.",
    ]),
  ],
  "bloqueio-de-horarios-agenda-medica": [
    s(
      "Calendário anual de bloqueios",
      [
        "No começo do ano, reserve meia hora para marcar tudo o que já é conhecido. Assim a agenda nasce correta:",
      ],
      [
        "Feriados nacionais e municipais.",
        "Congressos e cursos que você pretende fazer.",
        "Férias, mesmo que as datas sejam aproximadas.",
        "Manutenção do consultório ou dias de organização administrativa.",
      ],
    ),
  ],
  "lista-de-espera-consulta-pediatrica": [
    s("Modelo de registro e de mensagem", [
      "**Registro mínimo:** data do pedido, nome da criança, responsável, telefone, motivo e janela de horários aceita.",
      '**Mensagem ao liberar um horário:** "Olá, [responsável]! Abriu um horário amanhã às [hora] para o(a) [criança]. Quer ficar com ele? Se me responder até [hora limite], reservo para vocês."',
      "O prazo curto de resposta é importante: sem ele, o horário fica parado enquanto você espera.",
    ]),
  ],
  "confirmacao-de-consulta-pediatrica": [
    s(
      "O que fazer com cada resposta",
      ["Tenha uma ação definida para cada tipo de retorno:"],
      [
        "**Confirmou:** marque como confirmado na agenda e siga em frente.",
        "**Pediu para remarcar:** ofereça duas opções de horário na mesma conversa.",
        "**Cancelou:** libere o horário e ofereça a quem está na lista de espera.",
        "**Não respondeu:** envie um segundo aviso curto no dia, ou ligue se for um caso prioritário.",
      ],
    ),
  ],
  "link-de-agendamento-para-consultorio": [
    s(
      "Checklist antes de divulgar o link",
      ["Faça este teste como se fosse uma família:"],
      [
        "Abra o link no celular e confira se carrega rápido e se o texto está claro.",
        "Tente marcar um horário e veja se o pedido chega até você.",
        "Verifique se os horários bloqueados não aparecem como livres.",
        "Confira nome, endereço e especialidade exibidos.",
        "Combine consigo mesmo um prazo de resposta e cumpra.",
      ],
    ),
  ],
  "prontuario-eletronico-pediatria-o-que-deve-ter": [
    so(
      "Teste de 15 minutos antes de escolher um sistema",
      ["Use o período de teste para simular uma família real:"],
      [
        "Cadastre uma criança com data de nascimento e idade gestacional.",
        "Registre peso, estatura e perímetro cefálico e veja se a curva aparece sozinha.",
        "Abra um modelo de consulta e edite o texto.",
        "Anexe um exame em PDF.",
        "Cadastre um irmão e confira se a família é reconhecida.",
      ],
    ),
  ],
  "modelo-de-prontuario-puericultura": [
    s(
      "Esqueleto de texto para adaptar",
      [
        "Um ponto de partida de estrutura, com campos para você preencher e editar (não é texto clínico pronto):",
      ],
      [
        "Alimentação: [descrever]",
        "Sono: [descrever]",
        "Eliminações: [descrever]",
        "Desenvolvimento: [marcos observados e relatados]",
        "Vacinação: [situação do calendário]",
        "Orientações: [temas conversados]",
        "Retorno: [data ou janela]",
      ],
    ),
  ],
  "como-registrar-sinais-vitais-na-consulta-pediatrica": [
    s(
      "Erros que distorcem o registro",
      ["Alguns hábitos tornam o dado menos confiável:"],
      [
        "Medir com a criança chorando e não anotar essa condição.",
        "Alternar o local de medida da temperatura entre consultas.",
        "Digitar o valor sem a unidade ou na casa errada.",
        "Anotar só o que está alterado e deixar de lado o que está normal.",
      ],
    ),
  ],
  "anamnese-pediatrica-padronizada": [
    so(
      "Como criar seu primeiro modelo em 20 minutos",
      ["Não comece do zero. Parta do que você já escreve:"],
      [
        "Pegue três consultas recentes do mesmo tipo.",
        "Marque o que se repete em todas.",
        "Escreva só a parte repetida como texto-base.",
        "Deixe colchetes onde cada criança é diferente.",
        "Use por uma semana e ajuste o que incomodar.",
      ],
    ),
  ],
  "exames-e-documentos-no-prontuario-digital": [
    s(
      "Rotina semanal para manter tudo em ordem",
      ["Uma sexta-feira de dez minutos evita acúmulo:"],
      [
        "Anexar à ficha da criança os exames que chegaram durante a semana.",
        "Conferir se os nomes dos arquivos seguem o padrão.",
        "Avisar as famílias cujo resultado já está disponível.",
        "Listar exames pedidos que ainda não voltaram.",
      ],
    ),
  ],
  "prontuario-papel-para-digital-migracao": [
    so(
      "Cronograma de 30 dias",
      ["Um plano realista para a virada:"],
      [
        "**Semana 1:** escolher o sistema, configurar agenda e modelos.",
        "**Semana 2:** cadastrar os pacientes ativos e treinar a equipe.",
        "**Semana 3:** usar o sistema em todas as consultas novas, com o papel como apoio.",
        "**Semana 4:** revisar o que faltou e decidir quando parar de abrir ficha em papel.",
      ],
    ),
  ],
  "backup-e-seguranca-prontuario-digital": [
    s(
      "Checklist de segurança de dez minutos",
      ["Percorra a lista uma vez por trimestre:"],
      [
        "Trocar a senha se ela for antiga ou repetida em outros serviços.",
        "Conferir quem tem acesso ao sistema e remover quem saiu da equipe.",
        "Atualizar o computador e o celular de trabalho.",
        "Testar se o bloqueio de tela está ativo.",
        "Confirmar com o fornecedor como e quando é feito o backup.",
      ],
    ),
  ],
  "curva-de-crescimento-oms-o-que-e": [
    so(
      "Como ler um gráfico em quatro passos",
      ["Com um pouco de prática, a leitura é rápida:"],
      [
        "Localize a idade da criança no eixo horizontal.",
        "Encontre a medida no eixo vertical e veja o ponto resultante.",
        "Compare o ponto com as linhas de percentil ao redor.",
        "Olhe os pontos anteriores e observe o caminho que a criança vem fazendo.",
      ],
    ),
  ],
  "percentil-ou-escore-z-qual-usar": [
    s(
      "Correspondência entre escore Z e percentil",
      ["Para ter uma referência em mente, estes são valores aproximados:"],
      [
        "Escore Z 0: percentil 50 (a mediana).",
        "Escore Z +1: percentil 84. Escore Z −1: percentil 16.",
        "Escore Z +2: perto do percentil 97,7. Escore Z −2: perto do percentil 2,3.",
        "As linhas clássicas P3 e P97 correspondem a um escore Z de cerca de −1,88 e +1,88.",
      ],
    ),
  ],
  "idade-corrigida-prematuros-curva": [
    s("Exemplo de cálculo passo a passo", [
      "Um bebê nasceu com 32 semanas de gestação, ou seja, oito semanas antes das 40. Hoje ele tem 6 meses de idade cronológica. Oito semanas equivalem a cerca de 2 meses. A idade corrigida é, então, de aproximadamente 4 meses, e é nela que a medida entra na curva.",
      "Registrar a idade gestacional ao nascer no cadastro permite que o cálculo seja feito sempre do mesmo jeito, em todas as consultas.",
    ]),
  ],
};
