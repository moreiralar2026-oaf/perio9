// Banco de 100 questões - Periodontia e Controle de Biofilme
// Módulos baseados no "Guia de Revisão de Alta Performance"
// Questões 1-15: extraídas/adaptadas diretamente do simulado original do guia
// Questões 16-100: originais, geradas para cobertura ampliada dos mesmos tópicos

const MODULES = [
  { id: 1, name: "Etiologia e Löe (1965)", range: [1, 17] },
  { id: 2, name: "Classificação 2018", range: [18, 38] },
  { id: 3, name: "Socransky e Microbiologia", range: [39, 53] },
  { id: 4, name: "Instrumental e Sondagem", range: [54, 73] },
  { id: 5, name: "Controle Químico (Farmacologia)", range: [74, 92] },
  { id: 6, name: "Casos Clínicos Integrados", range: [93, 100] },
];

const QUESTIONS = [
  // ===================== MÓDULO 1: ETIOLOGIA E LÖE (1965) — Q1-17 =====================
  {
    id: 1,
    module: 1,
    origin: "original-guia",
    stem: "No estudo clássico de Löe et al. (1965) sobre gengivite experimental em humanos, a sucessão microbiológica observada com a suspensão da higiene oral seguiu qual sequência?",
    options: [
      "De bacilos Gram-negativos para cocos Gram-positivos, seguidos de espiroquetas",
      "De cocos e bastonetes Gram-positivos para formas filamentosas, espiroquetas e bacilos Gram-negativos",
      "De espiroquetas para cocos Gram-positivos, sem alteração de bastonetes",
      "De fungos para bactérias Gram-positivas, estabilizando em cocos",
      "A microbiota permaneceu inalterada durante todo o experimento"
    ],
    correct: 1,
    hint: "Pense na lógica ecológica: o biofilme inicial é dominado por colonizadores simples e aeróbios; com a maturação (anaerobiose, maior espessura), surgem formas mais complexas.",
    comment: "O estudo de Löe demonstrou que a gengivite experimental segue uma sucessão ecológica previsível: a microbiota inicial é composta por cocos e bastonetes Gram-positivos (colonizadores primários, compatíveis com ambiente aeróbio/saúde). Com o acúmulo de placa, o ambiente se torna mais anaeróbio, permitindo o surgimento de formas filamentosas, espiroquetas e bacilos Gram-negativos — marcadores da transição para a doença. Essa é a base conceitual da 'hipótese da placa não específica' (depois refinada pela hipótese ecológica)."
  },
  {
    id: 2,
    module: 1,
    origin: "original-guia",
    stem: "Sobre o protocolo experimental de Löe et al. (1965), assinale a alternativa correta:",
    options: [
      "Foram avaliados 30 indivíduos por 7 dias, com retorno em 21 dias",
      "12 indivíduos com saúde periodontal suspenderam a higiene oral por 21 dias, e 100% desenvolveram gengivite clínica",
      "Os participantes mantiveram escovação normal, apenas suspendendo o uso do fio dental",
      "A reversão da gengivite exigiu 21 dias adicionais de higiene rigorosa",
      "Apenas 60% dos participantes desenvolveram sinais clínicos de inflamação"
    ],
    correct: 1,
    hint: "Os números-chave do estudo são: 12 participantes, 21 dias de suspensão, 100% de resposta e 7 dias para reversão.",
    comment: "O protocolo original incluiu 12 indivíduos previamente saudáveis periodontalmente, que suspenderam toda a higiene oral por 21 dias (3 semanas). O resultado foi unânime: 100% desenvolveram gengivite clínica, confirmando a relação causal entre acúmulo de biofilme e inflamação gengival. A reversão completa ocorreu em apenas 7 dias após a reintrodução da higiene mecânica — um dado frequentemente cobrado por contraste com o tempo de instalação."
  },
  {
    id: 3,
    module: 1,
    origin: "original-guia",
    stem: "Após a retomada da higiene oral mecânica no estudo de Löe et al., em quanto tempo houve restabelecimento total da saúde gengival?",
    options: [
      "24 horas",
      "3 dias",
      "7 dias",
      "14 dias",
      "21 dias"
    ],
    correct: 2,
    hint: "É o mesmo número que aparece no 'Top 10 Fatos Inegociáveis' do guia, em contraste com os 21 dias de instalação.",
    comment: "A reversibilidade da gengivite em 7 dias é um dos achados mais citados do estudo, pois demonstra o caráter reversível da gengivite (em oposição à periodontite, cuja perda de inserção é, em grande parte, irreversível). A assimetria entre 21 dias (instalação) e 7 dias (reversão) costuma ser usada em questões de 'tempo X' para testar memorização de dados numéricos específicos."
  },
  {
    id: 4,
    module: 1,
    origin: "original-expandida",
    stem: "O conceito moderno de etiologia periodontal, segundo a 'hipótese ecológica da placa' (Marsh), difere da hipótese da placa específica e não específica porque:",
    options: [
      "Atribui a doença exclusivamente à presença de um único patógeno-chave, independente do hospedeiro",
      "Considera que mudanças ambientais no sulco (ex.: aumento do pH, anaerobiose) selecionam uma microbiota disbiótica, que então se torna patogênica",
      "Nega qualquer papel da resposta imune do hospedeiro na progressão da doença",
      "Defende que toda a microbiota oral é igualmente patogênica em qualquer condição ambiental",
      "Restringe-se a explicar apenas infecções endodônticas, não doenças periodontais"
    ],
    correct: 1,
    hint: "'Ecológica' remete a um equilíbrio dinâmico entre ambiente e comunidade microbiana, não a um único agente fixo.",
    comment: "A hipótese ecológica da placa (Marsh, 1994) propõe que alterações no microambiente do sulco gengival — causadas pelo acúmulo de biofilme e pela resposta inflamatória do hospedeiro — favorecem o crescimento seletivo de espécies patogênicas (disbiose), que antes existiam em baixa proporção. Isso integra a hipótese da placa não específica (quantidade) com a específica (qualidade/composição), reconhecendo o papel central da interação hospedeiro-microbiota, e não apenas da presença de um patógeno isolado. NOTA DE INCERTEZA: este é um modelo teórico amplamente aceito, mas a etiologia periodontal continua sendo objeto de pesquisa ativa — não é um 'fato fechado' no mesmo sentido dos dados numéricos de Löe."
  },
  {
    id: 5,
    module: 1,
    origin: "original-expandida",
    stem: "Em relação à diferença entre gengivite e periodontite quanto à reversibilidade, é correto afirmar que:",
    options: [
      "Ambas são totalmente reversíveis com controle de biofilme, sem distinção clínica",
      "A gengivite é reversível (sem perda de inserção permanente); a periodontite envolve perda de inserção que, em geral, não é recuperada espontaneamente",
      "A periodontite é sempre reversível se tratada em até 21 dias",
      "A gengivite, uma vez instalada, evolui obrigatoriamente para periodontite em 7 dias",
      "Não há diferença biológica entre os dois quadros, apenas terminológica"
    ],
    correct: 1,
    hint: "Pense no que o estudo de Löe comprovou sobre reversibilidade — e por que isso não se aplica da mesma forma à perda óssea/de inserção.",
    comment: "A gengivite é uma inflamação restrita ao tecido gengival, sem perda de inserção conjuntiva ou óssea, e por isso é totalmente reversível com remoção do biofilme (como demonstrado em 7 dias no estudo de Löe). Já a periodontite envolve destruição do ligamento periodontal e do osso alveolar (perda de inserção clínica, NIC), que não se regenera espontaneamente — o tratamento visa estabilizar a doença e, eventualmente, ganhar inserção via procedimentos regenerativos, mas não há 'reversão completa' espontânea."
  },
  {
    id: 6,
    module: 1,
    origin: "original-expandida",
    stem: "Qual das alternativas abaixo é considerada FALSA sobre o biofilme dental, segundo o conceito microbiológico atual?",
    options: [
      "O biofilme é uma comunidade microbiana organizada, aderida a uma superfície e envolta em matriz extracelular",
      "O biofilme confere proteção às bactérias contra agentes antimicrobianos, em comparação a células planctônicas (livres)",
      "O biofilme é o agente etiológico primário e necessário para a doença periodontal",
      "O biofilme é um simples 'depósito' inerte de restos alimentares, sem organização estrutural",
      "Dentro do biofilme, ocorre comunicação intercelular (quorum sensing) entre as espécies bacterianas"
    ],
    correct: 3,
    hint: "Releia a primeira frase do guia sobre o que o biofilme NÃO é.",
    comment: "A alternativa D contraria diretamente a premissa central do guia: o biofilme não é apenas um 'depósito' passivo, mas sim uma comunidade microbiana estruturada, com matriz extracelular protetora, comunicação entre espécies (quorum sensing) e organização espacial — características que o tornam um ecossistema funcional e o agente etiológico primário e necessário (ainda que não suficiente isoladamente) da doença periodontal."
  },
  {
    id: 7,
    module: 1,
    origin: "original-expandida",
    stem: "Durante o experimento de Löe, na fase inicial de acúmulo de placa (primeiros dias), o predomínio microbiano é compatível com qual perfil?",
    options: [
      "Predomínio de bacilos Gram-negativos anaeróbios estritos",
      "Predomínio de espiroquetas móveis",
      "Predomínio de cocos e bastonetes Gram-positivos, em ambiente mais aeróbio",
      "Predomínio de fungos filamentosos",
      "Ausência total de microrganismos detectáveis"
    ],
    correct: 2,
    hint: "É a primeira etapa da sucessão descrita na questão 1 deste simulado.",
    comment: "Nos primeiros dias de acúmulo, a superfície dentária recém-limpa é colonizada predominantemente por cocos e bastonetes Gram-positivos facultativos (ex.: Streptococcus, Actinomyces), compatíveis com o ambiente ainda oxigenado da margem gengival. Esse perfil é típico de saúde ou gengivite inicial, e é o ponto de partida da sucessão ecológica descrita na questão 1."
  },
  {
    id: 8,
    module: 1,
    origin: "original-expandida",
    stem: "Assinale a afirmativa correta sobre a relação entre acúmulo de biofilme e tempo de exposição no estudo de gengivite experimental:",
    options: [
      "A gengivite clínica se instalou em 100% dos participantes após 21 dias sem higiene",
      "Apenas indivíduos com má higiene prévia desenvolveram gengivite",
      "A gengivite se instalou em 50% dos casos, independentemente do tempo",
      "O tempo de exposição não influenciou o desenvolvimento de inflamação",
      "Houve necessidade de inoculação bacteriana exógena para o desenvolvimento da gengivite"
    ],
    correct: 0,
    hint: "Revise o dado de '100%' associado ao desfecho clínico do estudo.",
    comment: "Reforçando o dado central do estudo: a suspensão da higiene oral por 21 dias em indivíduos previamente saudáveis resultou em gengivite clínica em 100% dos casos, sem necessidade de qualquer inoculação externa — a própria microbiota residente, ao se acumular sem perturbação mecânica, foi suficiente para gerar inflamação. Isso fundamenta a relação causal entre placa e gengivite."
  },
  {
    id: 9,
    module: 1,
    origin: "original-expandida",
    stem: "Sobre o papel do hospedeiro na etiologia da periodontite, segundo o modelo etiológico contemporâneo, é correto afirmar que:",
    options: [
      "A resposta imune-inflamatória do hospedeiro é irrelevante; apenas a carga bacteriana determina a doença",
      "A periodontite resulta da interação entre um biofilme disbiótico e uma resposta imune-inflamatória do hospedeiro que, em indivíduos suscetíveis, causa destruição tecidual",
      "Fatores genéticos e sistêmicos (ex.: diabetes, tabagismo) não influenciam a suscetibilidade à doença",
      "A destruição periodontal é causada diretamente pelas enzimas bacterianas, sem participação de mediadores do hospedeiro",
      "Todo indivíduo exposto a biofilme patogênico desenvolverá periodontite na mesma intensidade"
    ],
    correct: 1,
    hint: "Pense no 'modelo bidirecional' — bactéria + resposta do hospedeiro, modulado por fatores de risco.",
    comment: "O modelo etiopatogênico atual (Page & Kornman, e atualizações posteriores) entende a periodontite como resultado da interação entre um biofilme disbiótico e a resposta imune-inflamatória do hospedeiro. Em indivíduos suscetíveis (por fatores genéticos, sistêmicos como diabetes, ou comportamentais como tabagismo), essa resposta — embora destinada a controlar a infecção — acaba causando grande parte da destruição tecidual via mediadores como citocinas, MMPs e prostaglandinas. Esse é o racional por trás do conceito de 'Grau' na classificação de 2018, que incorpora fatores modificadores do hospedeiro."
  },
  {
    id: 10,
    module: 1,
    origin: "original-expandida",
    stem: "Qual das opções abaixo melhor descreve a importância histórica do estudo de Löe et al. (1965) para a periodontia?",
    options: [
      "Foi o primeiro estudo a propor tratamento cirúrgico como única forma de tratamento periodontal",
      "Estabeleceu experimentalmente, em humanos, a relação causal entre acúmulo de biofilme e desenvolvimento de gengivite, marcando a transição do modelo cirúrgico para o microbiológico",
      "Demonstrou que a escovação não tem efeito sobre a saúde gengival",
      "Foi conduzido exclusivamente em modelos animais, sem aplicação clínica humana",
      "Provou que apenas fatores genéticos determinam o desenvolvimento de gengivite"
    ],
    correct: 1,
    hint: "Conecte com a frase de abertura do guia sobre a 'transição do modelo terapêutico'.",
    comment: "O estudo de Löe et al. é considerado um marco porque forneceu evidência experimental direta, em humanos, de que o acúmulo de biofilme é causa suficiente para o desenvolvimento de gengivite, e que sua remoção reverte o quadro. Esse achado consolidou a transição de um modelo terapêutico centrado em procedimentos cirúrgicos/mecânicos isolados para um modelo centrado no controle etiológico (microbiológico) da doença — base conceitual de toda a periodontia moderna, incluindo a fase de terapia básica (raspagem e instrução de higiene) como primeira linha de tratamento."
  },
  {
    id: 11,
    module: 1,
    origin: "original-expandida",
    stem: "Em relação à microbiota associada à saúde periodontal (antes da suspensão da higiene no modelo de Löe), espera-se predomínio de:",
    options: [
      "Bacilos Gram-negativos anaeróbios estritos do Complexo Vermelho",
      "Espiroquetas do gênero Treponema",
      "Cocos Gram-positivos facultativos, em baixa quantidade e diversidade",
      "Fungos do gênero Candida em alta concentração",
      "Ausência completa de qualquer microrganismo no sulco gengival"
    ],
    correct: 2,
    hint: "A saúde periodontal não significa ausência de bactérias, mas sim uma microbiota equilibrada e de baixa complexidade.",
    comment: "Mesmo em condições de saúde periodontal, o sulco gengival abriga uma microbiota residente, predominantemente composta por cocos Gram-positivos facultativos, em baixa quantidade e diversidade, em equilíbrio com o hospedeiro (homeostase/simbiose). A doença surge não pela 'introdução' de bactérias, mas pela disbiose — alteração quantitativa e qualitativa dessa comunidade já residente, como demonstrado pela sucessão observada no estudo de Löe."
  },
  {
    id: 12,
    module: 1,
    origin: "original-expandida",
    stem: "Assinale a alternativa que apresenta corretamente a definição de 'agente etiológico primário e necessário', conforme aplicado ao biofilme na periodontite:",
    options: [
      "É a única causa suficiente para a doença, independentemente de qualquer outro fator",
      "É um fator cuja presença é indispensável para a doença ocorrer, embora sua presença isolada não garanta, por si só, a progressão em todos os indivíduos",
      "É um fator irrelevante, pois a doença pode ocorrer na ausência completa de biofilme",
      "Refere-se exclusivamente a vírus, não a bactérias",
      "Significa que o biofilme causa a doença apenas em pacientes imunossuprimidos"
    ],
    correct: 1,
    hint: "'Necessário' não é sinônimo de 'suficiente' — pense na diferença lógica entre as duas palavras.",
    comment: "Em termos de causalidade, 'necessário' significa que, sem o fator, a doença não ocorre (o biofilme precisa estar presente). Já 'suficiente' significaria que sua presença, isoladamente, garante a doença em qualquer indivíduo — o que não é o caso, pois a suscetibilidade do hospedeiro modula a resposta. Por isso o biofilme é descrito como agente etiológico primário e necessário, mas a expressão clínica da doença depende da interação com fatores do hospedeiro (Grau, na classificação de 2018)."
  },
  {
    id: 13,
    module: 1,
    origin: "original-expandida",
    stem: "Sobre os 'colonizadores primários' do biofilme dental, é correto afirmar que:",
    options: [
      "São tipicamente bacilos Gram-negativos anaeróbios estritos",
      "São, em geral, cocos Gram-positivos facultativos que aderem inicialmente à película adquirida sobre o esmalte",
      "Correspondem exclusivamente a espiroquetas",
      "Não participam da formação do biofilme, atuando apenas após sua maturação",
      "São sempre patógenos do Complexo Vermelho de Socransky"
    ],
    correct: 1,
    hint: "Pense em quem 'chega primeiro' à superfície dental limpa — o mesmo perfil descrito na fase inicial do estudo de Löe.",
    comment: "Os colonizadores primários (pioneiros) são predominantemente cocos e bastonetes Gram-positivos facultativos (ex.: Streptococcus sanguinis, Actinomyces) que se aderem à película adquirida — uma camada de glicoproteínas salivares sobre o esmalte. Esses microrganismos criam condições (adesinas, metabolismo) que favorecem a coadesão de colonizadores secundários e tardios, incluindo, eventualmente, espécies do Complexo Vermelho, em um processo sucessional análogo ao descrito no estudo de Löe."
  },
  {
    id: 14,
    module: 1,
    origin: "original-expandida",
    stem: "Considerando o estudo de Löe et al. (1965), qual seria o desfecho clínico esperado se, em vez de 21 dias, a suspensão da higiene durasse apenas 3 dias?",
    options: [
      "Periodontite estabelecida com perda óssea irreversível",
      "Ausência completa de qualquer alteração gengival",
      "Sinais iniciais de inflamação gengival, compatíveis com o início da sucessão microbiana, mas tipicamente sem o quadro de gengivite plenamente estabelecida observado em 21 dias",
      "Necrose tecidual extensa",
      "Reversão espontânea da microbiota para o perfil de saúde, sem qualquer intervenção"
    ],
    correct: 2,
    hint: "A inflamação gengival se desenvolve de forma gradual — pense em uma curva de instalação, não em um evento 'tudo ou nada' instantâneo.",
    comment: "A instalação da gengivite experimental é um processo gradual: já nos primeiros dias observam-se alterações iniciais no infiltrado inflamatório e na composição da placa, mas o quadro de gengivite clinicamente evidente e generalizada (100% dos participantes) foi documentado no ponto de 21 dias. Em um intervalo menor (3 dias), espera-se um estágio inicial da sucessão microbiana e da resposta inflamatória, ainda não plenamente estabelecido. NOTA: o guia-fonte não detalha pontos intermediários do estudo; esta inferência segue o modelo geral de instalação gradual de gengivite descrito na literatura periodontal."
  },
  {
    id: 15,
    module: 1,
    origin: "original-expandida",
    stem: "Qual é a principal implicação clínica prática do estudo de Löe et al. (1965) para a prevenção da doença periodontal?",
    options: [
      "Demonstra que apenas procedimentos cirúrgicos previnem a gengivite",
      "Reforça que o controle mecânico regular do biofilme é eficaz tanto na prevenção quanto na reversão da gengivite",
      "Sugere que a higiene oral deve ser realizada apenas uma vez por mês",
      "Indica que o uso de antibióticos sistêmicos é a principal medida preventiva",
      "Mostra que a gengivite é uma condição puramente genética, não influenciada pela higiene"
    ],
    correct: 1,
    hint: "Pense no 'antes e depois' do experimento: o que mudou quando a higiene foi retomada?",
    comment: "A principal implicação prática é que o controle mecânico regular do biofilme — escovação e uso de fio dental/dispositivos interdentais — é, ao mesmo tempo, a base da prevenção (impedindo a sucessão microbiana patogênica) e do tratamento da gengivite (revertendo a inflamação em poucos dias, como demonstrado pela reversão em 7 dias). Esse princípio sustenta a recomendação universal de higiene oral diária como pilar da saúde periodontal."
  },
  {
    id: 16,
    module: 1,
    origin: "original-expandida",
    stem: "Em relação à matriz extracelular do biofilme dental, é correto afirmar que ela:",
    options: [
      "É composta exclusivamente por células bacterianas mortas, sem função estrutural",
      "É formada por substâncias poliméricas extracelulares (EPS), incluindo polissacarídeos, proteínas e DNA extracelular, conferindo estrutura e proteção à comunidade",
      "Impede totalmente a entrada de nutrientes, levando à morte de todas as bactérias do biofilme",
      "É removida espontaneamente pela saliva em poucas horas, sem necessidade de higiene mecânica",
      "Não tem qualquer papel na resistência a antimicrobianos"
    ],
    correct: 1,
    hint: "Pense na sigla EPS (substâncias poliméricas extracelulares) e em sua função de 'andaime' protetor.",
    comment: "A matriz de substâncias poliméricas extracelulares (EPS) — composta por polissacarídeos, proteínas, lipídeos e DNA extracelular — forma o 'andaime' estrutural do biofilme, conferindo coesão à comunidade e funcionando como barreira física e química que reduz a penetração de agentes antimicrobianos (incluindo a clorexidina) e de células de defesa do hospedeiro. É um dos principais motivos pelos quais a desorganização mecânica do biofilme é considerada padrão-ouro: ela rompe essa matriz protetora, expondo as bactérias."
  },
  {
    id: 17,
    module: 1,
    origin: "original-expandida",
    stem: "Sobre o conceito de 'reversibilidade' aplicado à gengivite induzida por placa, marque a alternativa correta:",
    options: [
      "A reversibilidade depende exclusivamente da idade do paciente, não do controle de biofilme",
      "A reversibilidade ocorre porque a inflamação gengival, na ausência de perda de inserção, regride com a remoção da causa (biofilme), restaurando a arquitetura tecidual normal",
      "A gengivite nunca regride, mesmo com remoção completa do biofilme",
      "A reversibilidade só é possível com uso de antibióticos sistêmicos associados",
      "A reversibilidade é sinônimo de regeneração óssea completa"
    ],
    correct: 1,
    hint: "Foque no motivo biológico: o que NÃO foi destruído na gengivite, que permite a volta ao normal?",
    comment: "A reversibilidade da gengivite se baseia no fato de que, nesse estágio, não há perda de inserção conjuntiva nem perda óssea — a inflamação está restrita ao epitélio e tecido conjuntivo gengival, sem destruição do aparato de sustentação. Removendo-se a causa (biofilme), o processo inflamatório regride e a arquitetura tecidual retorna ao normal, como demonstrado pelos 7 dias de reversão no estudo de Löe. Esse conceito é central para diferenciar gengivite (reversível) de periodontite (com sequelas estruturais permanentes)."
  },

  // ===================== MÓDULO 2: CLASSIFICAÇÃO 2018 — Q18-38 =====================
  {
    id: 18,
    module: 2,
    origin: "original-guia",
    stem: "A nova classificação das doenças periodontais (2018) substituiu as antigas categorias 'Crônica' e 'Agressiva' pelo conceito de:",
    options: [
      "Periodontite Refratária, classificada apenas por idade de início",
      "Periodontite Única, estratificada por Estágio (severidade/complexidade) e Grau (risco de progressão)",
      "Periodontite Localizada e Generalizada, sem outros critérios",
      "Gengivite Crônica e Periodontite Aguda, mantendo a nomenclatura antiga com novos limiares",
      "Doença Periodontal Tipo I e Tipo II, por analogia ao diabetes"
    ],
    correct: 1,
    hint: "Dois eixos de classificação substituem a antiga dicotomia 'crônica vs. agressiva'.",
    comment: "A classificação de 2018 (Workshop AAP/EFP) unificou as antigas categorias de periodontite 'crônica' e 'agressiva' em um único diagnóstico — Periodontite — estratificado por dois eixos independentes: Estágio (I a IV), que reflete a severidade (NIC, perda óssea, perda dentária) e a complexidade do tratamento; e Grau (A, B ou C), que reflete o risco/velocidade de progressão e a resposta esperada ao tratamento, incorporando fatores de risco como tabagismo e diabetes."
  },
  {
    id: 19,
    module: 2,
    origin: "original-guia",
    stem: "Um paciente de 40 anos apresenta perda óssea radiográfica de 50% no primeiro molar. Qual o Grau, segundo a evidência indireta (% de perda óssea / idade)?",
    options: [
      "Grau A, pois a razão é menor que 0,25",
      "Grau B, pois a razão está entre 0,25 e 1,0",
      "Grau C, pois a razão é maior que 1,0",
      "Não é possível calcular o Grau sem dados de tabagismo",
      "Grau A, pois a idade é fator predominante isolado"
    ],
    correct: 2,
    hint: "Calcule: 50 dividido por 40. Compare o resultado com os limiares da Tabela 2 (Grau A < 0,25; B entre 0,25-1,0; C > 1,0).",
    comment: "Cálculo: 50 (% de perda óssea) ÷ 40 (idade) = 1,25. Como 1,25 > 1,0, o paciente se classifica como Grau C (progressão rápida), pela evidência indireta de progressão. Esse cálculo de razão %PO/idade é um dos pontos mais cobrados em provas, pois exige aplicação numérica direta da Tabela 2 do guia, não apenas memorização."
  },
  {
    id: 20,
    module: 2,
    origin: "original-guia",
    stem: "Qual fator de complexidade local é suficiente para elevar uma periodontite de Estágio II para Estágio III, mesmo que o NIC interproximal esteja em faixa de Estágio II (3-4 mm)?",
    options: [
      "Presença de cálculo supragengival visível",
      "Sangramento à sondagem maior que 10%",
      "Presença de lesão de furca Grau II ou III, ou defeitos ósseos verticais ≥ 3 mm",
      "Mobilidade dentária Grau 0",
      "Presença de gengivite localizada"
    ],
    correct: 2,
    hint: "Compare a coluna 'Complexidade Local' do Estágio II com a do Estágio III na Tabela 1.",
    comment: "Na Tabela 1 (Estágio), os fatores de complexidade podem 'puxar' o diagnóstico para um estágio mais avançado mesmo que o NIC isoladamente sugira um estágio menor — prevalece o pior parâmetro. Para o Estágio III, a presença de defeitos ósseos verticais ≥ 3 mm ou lesão de furca Grau II/III são suficientes para classificar o caso nesse estágio, independentemente do NIC estar na faixa de 3-4 mm (típica do Estágio II). Essa é a essência do 'fator pegajoso' mencionado no guia."
  },
  {
    id: 21,
    module: 2,
    origin: "original-guia",
    stem: "Qual a posologia padrão internacional de clorexidina 0,12% para bochecho adjuvante no controle de biofilme?",
    options: [
      "10 ml a 0,2% por 30 segundos, 3x ao dia",
      "15 ml a 0,12% por 1 minuto, 2x ao dia",
      "20 ml a 0,12% por 2 minutos, 1x ao dia",
      "5 ml a 0,12% por 1 minuto, 4x ao dia",
      "15 ml a 0,2% por 1 minuto, 2x ao dia"
    ],
    correct: 1,
    hint: "O guia apresenta duas opções de concentração/volume — a 'padrão internacional' é a Opção A.",
    comment: "A posologia padrão internacional consiste em 15 ml de clorexidina a 0,12%, por 1 minuto, 2 vezes ao dia. A alternativa de 10 ml a 0,2% (Opção B) também é descrita no guia como uma variante de protocolo, mas a 'padrão internacional' especificamente referida é a de 15 ml/0,12%. É comum que provas tentem confundir essas duas opções, trocando volume e concentração entre si."
  },
  {
    id: 22,
    module: 2,
    origin: "original-expandida",
    stem: "Um paciente apresenta NIC interproximal de 6 mm no dente de maior perda, perda óssea radiográfica no terço médio, sem perda dentária por periodontite e sem lesões de furca ou defeitos verticais ≥3mm. Qual o Estágio mais provável?",
    options: [
      "Estágio I",
      "Estágio II",
      "Estágio III",
      "Estágio IV",
      "Não classificável sem dados de Grau"
    ],
    correct: 2,
    hint: "NIC ≥ 5mm e perda óssea em terço médio já direcionam para um estágio específico — verifique se há critérios que apontem para o estágio seguinte.",
    comment: "NIC ≥ 5 mm e perda óssea radiográfica no terço médio são compatíveis tanto com Estágio III quanto IV (a tabela apresenta os mesmos valores para NIC e perda óssea nesses dois estágios). O fator discriminante entre III e IV é a perda dentária (≤4 dentes = III; ≥5 dentes = IV) e/ou complexidade adicional (colapso oclusal, <20 dentes remanescentes para o Estágio IV). Como o caso não relata perda dentária por periodontite nem os fatores de complexidade do Estágio IV, classifica-se como Estágio III."
  },
  {
    id: 23,
    module: 2,
    origin: "original-expandida",
    stem: "Sobre o diagnóstico de 'Saúde Periodontal em Periodonto Reduzido' (paciente já tratado de periodontite), é correto afirmar que:",
    options: [
      "Exige que o NIC retorne aos valores anteriores à doença, com regeneração completa do osso perdido",
      "É incompatível com qualquer recessão gengival",
      "Caracteriza-se por sangramento à sondagem <10% dos sítios, com NIC estável (ainda que apical à JCE/reduzido)",
      "Só pode ser declarada se o paciente nunca tiver recebido tratamento periodontal cirúrgico",
      "Exige profundidade de sondagem igual a zero em todos os sítios"
    ],
    correct: 2,
    hint: "A diferença entre 'periodonto íntegro' e 'periodonto reduzido' está na presença de perda de inserção PRÉVIA já estabilizada, não na ausência de doença atual.",
    comment: "Um paciente com histórico de periodontite tratada pode atingir 'saúde periodontal em periodonto reduzido': não há mais inflamação ativa (SS <10% dos sítios), mas o nível de inserção clínica permanece mais apical do que o original (reduzido), de forma estável — ou seja, não há regeneração espontânea da perda já ocorrida, mas também não há progressão ativa. Esse conceito é importante para diferenciar 'saúde' de 'remissão'/'estabilidade' em pacientes com sequelas estruturais permanentes da doença prévia."
  },
  {
    id: 24,
    module: 2,
    origin: "original-expandida",
    stem: "Um paciente fumante de 15 cigarros/dia, com HbA1c de 6,5%, apresenta evidência indireta de progressão (%PO/idade) = 0,6. Qual seu Grau, considerando o critério que prevalece?",
    options: [
      "Grau A, pois a HbA1c está abaixo de 7,0%",
      "Grau B, pois a evidência indireta está entre 0,25 e 1,0, ignorando-se os modificadores",
      "Grau C, pois o tabagismo ≥10 cigarros/dia é um modificador que eleva o grau, mesmo com evidência indireta de Grau B",
      "Grau A, pois a média entre os critérios resulta em Grau A",
      "Não é possível determinar o Grau sem dados radiográficos seriados"
    ],
    correct: 2,
    hint: "Na classificação de 2018, fatores modificadores (tabagismo, diabetes) podem 'puxar' o grau para a categoria mais grave, mesmo que a evidência direta/indireta de progressão sugira um grau menor.",
    comment: "A evidência indireta (%PO/idade = 0,6) está na faixa de Grau B (0,25-1,0). Entretanto, o tabagismo ≥10 cigarros/dia é classificado como modificador de Grau C, independentemente da HbA1c (6,5%, que isoladamente seria compatível com Grau B). Na lógica da classificação de 2018, qualquer fator modificador presente que aponte para o grau mais grave é suficiente para reclassificar o paciente nesse grau (princípio do 'pior critério prevalece', análogo ao Estágio). Portanto, o paciente é Grau C devido ao tabagismo, mesmo com HbA1c controlada."
  },
  {
    id: 25,
    module: 2,
    origin: "original-expandida",
    stem: "Sobre os limiares de perda óssea radiográfica no Estágio I da periodontite, é correto afirmar que:",
    options: [
      "A perda óssea está restrita ao terço apical, acima de 30%",
      "A perda óssea está restrita ao terço coronal, sendo inferior a 15%",
      "A perda óssea atinge o terço médio, entre 15-30%",
      "Não há critério radiográfico definido para o Estágio I",
      "A perda óssea deve ser superior a 50% para caracterizar o Estágio I"
    ],
    correct: 1,
    hint: "Estágio I é o mais incipiente — compare com os valores de NIC (1-2mm) na mesma coluna da Tabela 1.",
    comment: "No Estágio I (periodontite incipiente), a perda óssea radiográfica está restrita ao terço coronal da raiz e é inferior a 15%, coerente com o NIC interproximal de 1-2 mm. Esses valores representam o limiar entre gengivite (sem perda óssea) e a periodontite mais leve detectável radiograficamente."
  },
  {
    id: 26,
    module: 2,
    origin: "original-expandida",
    stem: "Diferencie corretamente os critérios de perda dentária entre Estágio III e Estágio IV:",
    options: [
      "Estágio III: nenhuma perda dentária; Estágio IV: até 4 dentes perdidos",
      "Estágio III: ≤4 dentes perdidos por periodontite; Estágio IV: ≥5 dentes perdidos por periodontite",
      "Ambos os estágios exigem exatamente 5 dentes perdidos",
      "A perda dentária não é critério em nenhum dos dois estágios",
      "Estágio III: ≥5 dentes; Estágio IV: ≤4 dentes (ordem inversa à intuitiva)"
    ],
    correct: 1,
    hint: "Quanto mais avançado o estágio, maior o número de dentes perdidos por periodontite — a relação é direta, não inversa.",
    comment: "Conforme a Tabela 1, o Estágio III admite até 4 dentes perdidos por periodontite (≤4), enquanto o Estágio IV exige 5 ou mais dentes perdidos (≥5) atribuíveis à periodontite. Esse critério, junto com os fatores de complexidade (colapso oclusal, trauma oclusal secundário, menos de 20 dentes remanescentes), é um dos principais diferenciadores entre os dois estágios mais avançados, já que NIC e perda óssea radiográfica podem ser idênticos entre III e IV."
  },
  {
    id: 27,
    module: 2,
    origin: "original-expandida",
    stem: "Um paciente apresenta NIC interproximal de 3 mm no sítio de maior perda e perda óssea radiográfica no terço coronal entre 15-30%, sem fatores de complexidade adicionais. Qual o Estágio correspondente?",
    options: [
      "Estágio I",
      "Estágio II",
      "Estágio III",
      "Estágio IV",
      "Saúde periodontal, pois NIC de 3mm é fisiológico"
    ],
    correct: 1,
    hint: "NIC de 3mm está na faixa de qual estágio na Tabela 1? E a perda óssea de 15-30% confirma ou contradiz esse estágio?",
    comment: "NIC interproximal de 3-4 mm e perda óssea radiográfica no terço coronal entre 15-30% são, ambos, critérios característicos do Estágio II (periodontite moderada). Sem fatores de complexidade que sugiram avanço para III (defeitos verticais ≥3mm, lesão de furca II/III) ou critérios de perda dentária do IV, o caso se classifica como Estágio II."
  },
  {
    id: 28,
    module: 2,
    origin: "original-expandida",
    stem: "Sobre a profundidade de sondagem (PS) como critério de complexidade local nos Estágios I e II, é correto afirmar que:",
    options: [
      "Estágio I: PS ≤4mm; Estágio II: PS ≤5mm, ambos associados a perda óssea horizontal",
      "Estágio I: PS ≥7mm; Estágio II: PS ≥10mm",
      "A profundidade de sondagem não é considerada nesses estágios",
      "Estágio I e II exigem, obrigatoriamente, perda óssea vertical",
      "Estágio I: PS ≤5mm; Estágio II: PS ≤4mm (ordem inversa à tabela)"
    ],
    correct: 0,
    hint: "Quanto mais avançado o estágio, maior a profundidade de sondagem tolerada como critério de complexidade — e o padrão de perda óssea é horizontal em ambos.",
    comment: "Segundo a Tabela 1, o Estágio I apresenta complexidade local com PS ≤4mm e perda óssea horizontal, enquanto o Estágio II apresenta PS ≤5mm, também com perda óssea horizontal. A presença de perda óssea vertical (não horizontal) já é um fator de complexidade que aponta para Estágio III, conforme discutido na questão sobre defeitos verticais ≥3mm."
  },
  {
    id: 29,
    module: 2,
    origin: "original-expandida",
    stem: "Em relação ao critério de Grau A (progressão lenta), assinale a alternativa correta quanto à evidência direta de progressão:",
    options: [
      "Perda óssea/inserção ≥2mm em 5 anos",
      "Ausência de perda óssea/inserção documentada em 5 anos (com radiografias/registros disponíveis)",
      "Perda óssea/inserção entre 0,25 e 1,0mm em 5 anos",
      "Não há critério de evidência direta para Grau A",
      "Perda óssea/inserção >50% em 5 anos"
    ],
    correct: 1,
    hint: "Compare com o Grau B ('<2mm em 5 anos') e o Grau C ('≥2mm em 5 anos') — o Grau A é o extremo de menor progressão.",
    comment: "Para o Grau A (progressão lenta), a evidência direta de progressão é a ausência de perda óssea ou de inserção detectável em um período de observação de pelo menos 5 anos (com radiografias ou documentação periodontal comparável disponíveis). Em contraste, o Grau B admite perda <2mm em 5 anos, e o Grau C, perda ≥2mm em 5 anos — uma progressão crescente entre os três graus."
  },
  {
    id: 30,
    module: 2,
    origin: "original-expandida",
    stem: "Por que a classificação de 2018 incorporou o tabagismo e a diabetes (HbA1c) como critérios para definição do Grau, e não do Estágio?",
    options: [
      "Porque tabagismo e diabetes alteram retroativamente o NIC já existente",
      "Porque o Grau reflete o risco de progressão futura e a resposta ao tratamento, e esses fatores são reconhecidos modificadores do risco/velocidade de progressão da doença, não da severidade já instalada",
      "Porque o Estágio é definido exclusivamente por exames de sangue",
      "Porque tabagismo e diabetes só afetam a estética gengival, não a progressão da doença",
      "Não há relação lógica; a escolha foi arbitrária"
    ],
    correct: 1,
    hint: "Estágio = 'foto do dano já causado'; Grau = 'previsão de velocidade futura'. Em qual desses dois conceitos um fator de RISCO se encaixa melhor?",
    comment: "O Estágio descreve o status atual/histórico da doença (quanto dano já ocorreu e quão complexo é o tratamento), enquanto o Grau estima a velocidade de progressão futura e a resposta esperada ao tratamento. Tabagismo e diabetes descompensada (HbA1c elevada) são fatores de risco bem estabelecidos para progressão mais rápida e pior resposta terapêutica, por isso são incorporados como modificadores do Grau — permitindo ajustar a intensidade da terapia e da manutenção de acordo com o risco individual, mesmo que dois pacientes tenham o mesmo Estágio."
  },
  {
    id: 31,
    module: 2,
    origin: "original-expandida",
    stem: "Um paciente apresenta sangramento à sondagem em 8% dos sítios, profundidade de sondagem ≤3mm em todos os sítios, e nunca teve diagnóstico de periodontite (sem perda de inserção). Qual o diagnóstico mais adequado?",
    options: [
      "Periodontite Estágio I, Grau A",
      "Gengivite localizada",
      "Saúde periodontal em periodonto íntegro",
      "Periodontite em remissão",
      "Saúde periodontal em periodonto reduzido"
    ],
    correct: 2,
    hint: "Compare com os limiares de SS<10% e PS≤3mm descritos para 'Saúde em Periodonto Íntegro' no guia — e note que não há histórico de perda de inserção.",
    comment: "Com SS de 8% (<10%), PS ≤3mm em todos os sítios e ausência de qualquer perda de inserção/periodonto reduzido, o quadro corresponde a Saúde Periodontal em Periodonto Íntegro — o padrão de normalidade clínica. Não há critério para periodontite (sem NIC/perda óssea) nem para gengivite (SS abaixo do limiar de 10%)."
  },
  {
    id: 32,
    module: 2,
    origin: "original-expandida",
    stem: "Considerando a relação entre Estágio e necessidade de tratamento, qual afirmação está correta?",
    options: [
      "O Estágio não influencia o plano de tratamento, apenas o prognóstico estético",
      "Estágios mais avançados (III e IV), especialmente com fatores de complexidade como lesões de furca e defeitos verticais, tendem a demandar abordagens terapêuticas mais complexas (ex.: terapia regenerativa, avaliação para perda dentária e reabilitação)",
      "Todos os Estágios exigem exatamente o mesmo protocolo de raspagem, sem variação",
      "O Estágio IV nunca necessita de tratamento, apenas acompanhamento",
      "Apenas o Grau determina a complexidade do tratamento; o Estágio é puramente descritivo e sem impacto terapêutico"
    ],
    correct: 1,
    hint: "Pense em por que a 'Complexidade' é parte do nome do eixo Estágio — ela tem implicação direta na dificuldade/tipo de tratamento.",
    comment: "O eixo Estágio incorpora explicitamente critérios de complexidade do tratamento (ex.: presença de lesões de furca, defeitos ósseos verticais, necessidade de reabilitação por perdas dentárias). Por isso, estágios mais avançados não indicam apenas 'mais dano', mas também a necessidade de abordagens terapêuticas mais complexas — desde raspagem e alisamento radicular básicos (Estágio I-II) até cirurgia ressectiva/regenerativa, tratamento de furcas e planejamento reabilitador multidisciplinar (Estágios III-IV)."
  },
  {
    id: 33,
    module: 2,
    origin: "original-expandida",
    stem: "Sobre o critério de NIC interproximal para diferenciação entre Estágio I e Estágio II, é correto afirmar que:",
    options: [
      "Estágio I: 1-2mm; Estágio II: 3-4mm — medidos no sítio de maior perda de inserção",
      "Estágio I: 3-4mm; Estágio II: 1-2mm",
      "Ambos os estágios compartilham o mesmo intervalo de NIC (≥5mm)",
      "O NIC não é utilizado para diferenciar Estágio I de II, apenas perda óssea radiográfica",
      "Estágio I: ≥5mm; Estágio II: 1-2mm"
    ],
    correct: 0,
    hint: "Releia a primeira linha da Tabela 1 — os valores crescem progressivamente do Estágio I ao IV.",
    comment: "O NIC interproximal no sítio de maior perda é o principal critério inicial de estadiamento: Estágio I corresponde a 1-2mm, Estágio II a 3-4mm, e Estágios III/IV a ≥5mm (diferenciados depois por perda dentária e complexidade). Esse parâmetro deve ser avaliado no(s) sítio(s) de maior perda de inserção, não na média de todos os sítios — outro ponto frequentemente testado em provas."
  },
  {
    id: 34,
    module: 2,
    origin: "original-expandida",
    stem: "Em relação ao 'colapso oclusal' e 'trauma oclusal secundário' como critérios de complexidade, esses fatores são característicos de qual Estágio?",
    options: [
      "Estágio I",
      "Estágio II",
      "Estágio III",
      "Estágio IV",
      "Não constam em nenhum Estágio, sendo critérios apenas de Grau"
    ],
    correct: 3,
    hint: "São critérios de complexidade do estágio mais avançado, junto com 'menos de 20 dentes remanescentes'.",
    comment: "Colapso oclusal, trauma oclusal secundário e menos de 20 dentes remanescentes são fatores de complexidade característicos do Estágio IV — refletindo um quadro de destruição periodontal extensa, com repercussões na função mastigatória e na estabilidade oclusal, frequentemente exigindo reabilitação protética/ortodôntica associada ao tratamento periodontal."
  },
  {
    id: 35,
    module: 2,
    origin: "original-expandida",
    stem: "Sobre a evolução terminológica da periodontite, qual termo NÃO é mais utilizado na classificação de 2018 para descrever formas da doença anteriormente diferenciadas pela idade de início e velocidade de progressão?",
    options: [
      "Periodontite Estágio III",
      "Periodontite Grau C",
      "Periodontite Agressiva",
      "Periodontite (sem qualificador adicional, com Estágio e Grau)",
      "Periodontite Estágio I, Grau A"
    ],
    correct: 2,
    hint: "Releia a frase de abertura do Tópico 2 do guia sobre nomenclaturas abandonadas.",
    comment: "A classificação de 2018 aboliu os termos 'Periodontite Crônica' e 'Periodontite Agressiva' (que se baseavam fortemente em idade de início e velocidade de progressão de forma categórica). Casos que antes seriam chamados de 'agressivos' são hoje descritos como Periodontite (diagnóstico único), com Estágio elevado e, frequentemente, Grau C — capturando a gravidade e a rápida progressão sem recorrer à antiga nomenclatura categórica."
  },
  {
    id: 36,
    module: 2,
    origin: "original-expandida",
    stem: "Um paciente de 25 anos apresenta perda óssea radiográfica de 20% e ausência de fatores modificadores (não fumante, sem diabetes). Qual a evidência indireta de progressão (%PO/idade) e o Grau correspondente, na ausência de evidência direta?",
    options: [
      "0,8 — Grau B",
      "0,2 — Grau A",
      "1,25 — Grau C",
      "5,0 — Grau C",
      "0,8 — Grau A"
    ],
    correct: 0,
    hint: "Calcule 20÷25 e compare com os limiares: <0,25 = A; 0,25-1,0 = B; >1,0 = C.",
    comment: "Cálculo: 20 ÷ 25 = 0,8. Esse valor está dentro do intervalo 0,25-1,0, correspondendo ao Grau B (progressão moderada). Como não há modificadores presentes (não fumante, sem diabetes) que elevem o grau, e não há menção a evidência direta (radiografias seriadas) disponível, o Grau B pela evidência indireta é o classificador aplicável neste caso."
  },
  {
    id: 37,
    module: 2,
    origin: "original-expandida",
    stem: "Assinale a alternativa que descreve corretamente o conceito de 'estabilidade' da periodontite após tratamento, segundo a lógica da classificação de 2018:",
    options: [
      "Estabilidade significa reversão completa do Estágio para um número menor (ex.: de III para I)",
      "Estabilidade refere-se ao controle dos fatores de risco e da inflamação (SS<10%, PS adequada), mantendo-se o Estágio diagnosticado (que reflete o dano histórico cumulativo), sem progressão adicional",
      "Estabilidade é sinônimo de cura definitiva, com eliminação total do risco de recidiva",
      "O Estágio é recalculado a cada consulta de manutenção, podendo diminuir com a melhora clínica",
      "Estabilidade só pode ser declarada após extração de todos os dentes com mobilidade Grau 2 ou 3"
    ],
    correct: 1,
    hint: "O Estágio reflete o 'histórico cumulativo de dano' — pense se esse tipo de medida pode 'regredir' numericamente após tratamento bem-sucedido.",
    comment: "O Estágio captura o dano estrutural cumulativo (NIC, perda óssea, perda dentária), que não regride espontaneamente mesmo com tratamento bem-sucedido — por isso, o diagnóstico de Estágio permanece o mesmo (ex.: 'Periodontite Estágio III, em remissão/estável'), refletindo a história da doença. A 'estabilidade' refere-se ao controle da atividade inflamatória atual (SS<10%, ausência de bolsas profundas progressivas), análogo ao conceito de saúde periodontal em periodonto reduzido aplicado a um caso já estadiado."
  },
  {
    id: 38,
    module: 2,
    origin: "original-expandida",
    stem: "Qual das seguintes combinações representa, de forma coerente, um diagnóstico completo segundo a classificação de 2018?",
    options: [
      "Gengivite Estágio II, Grau B",
      "Periodontite Estágio III, Grau C, em paciente fumante com HbA1c 8%",
      "Saúde Periodontal Estágio I",
      "Periodontite Grau IV, Estágio C",
      "Periodontite Aguda Generalizada, Estágio A"
    ],
    correct: 1,
    hint: "Apenas 'Periodontite' utiliza o sistema Estágio (I-IV) + Grau (A-C); gengivite e saúde periodontal não são estadiadas/graduadas dessa forma, e os eixos não devem ser invertidos.",
    comment: "O sistema Estágio (numerado I-IV, refletindo severidade/complexidade) + Grau (em letras A-C, refletindo risco de progressão) aplica-se especificamente ao diagnóstico de Periodontite — não a gengivite nem a 'saúde periodontal', que têm suas próprias descrições (sem estadiamento/graduação nesses moldes). Um diagnóstico coerente seria, por exemplo, 'Periodontite Estágio III, Grau C', com a justificativa dos modificadores (tabagismo, HbA1c elevada) sustentando o Grau C. As demais alternativas misturam termos abandonados (Crônica/Agressiva/Aguda) ou invertem a lógica numeração/letras dos eixos."
  },

  // ===================== MÓDULO 3: SOCRANSKY E MICROBIOLOGIA — Q39-53 =====================
  {
    id: 39,
    module: 3,
    origin: "original-guia",
    stem: "Quais bactérias compõem o Complexo Vermelho de Socransky, diretamente associado à progressão da periodontite?",
    options: [
      "Streptococcus mutans, Lactobacillus e Actinomyces",
      "Porphyromonas gingivalis, Tannerella forsythia e Treponema denticola",
      "Aggregatibacter actinomycetemcomitans, Eikenella corrodens e Capnocytophaga",
      "Fusobacterium nucleatum, Prevotella intermedia e Campylobacter rectus",
      "Candida albicans, Streptococcus sanguinis e Veillonella"
    ],
    correct: 1,
    hint: "O 'macete' do guia é 'T-T-P'.",
    comment: "O Complexo Vermelho de Socransky é composto por Porphyromonas gingivalis, Tannerella forsythia e Treponema denticola — espécies fortemente associadas à profundidade de bolsa periodontal e ao sangramento à sondagem, sendo consideradas os patógenos periodontais clássicos mais relacionados à progressão da doença. O mnemônico 'T-T-P' (Treponema, Tannerella, Porphyromonas) ajuda na memorização, embora a ordem alfabética/de citação possa variar entre fontes."
  },
  {
    id: 40,
    module: 3,
    origin: "original-guia",
    stem: "Qual é o principal patógeno do Complexo Vermelho de Socransky, frequentemente citado como 'palavra-chave' em questões sobre periodontite?",
    options: [
      "Treponema denticola",
      "Tannerella forsythia",
      "Porphyromonas gingivalis",
      "Fusobacterium nucleatum",
      "Aggregatibacter actinomycetemcomitans"
    ],
    correct: 2,
    hint: "É a primeira bactéria listada no Complexo Vermelho no guia, e a mais frequentemente citada na literatura como 'patógeno-chave' (keystone pathogen).",
    comment: "Porphyromonas gingivalis é frequentemente descrita na literatura como um 'patógeno-chave' (keystone pathogen) — capaz de modular a resposta imune do hospedeiro e a composição do biofilme mesmo em baixa abundância relativa, favorecendo a disbiose. É a bactéria mais citada isoladamente em questões sobre periodontite crônica/Estágios avançados, embora a doença seja poligênica e polimicrobiana, não causada por um único organismo isolado."
  },
  {
    id: 41,
    module: 3,
    origin: "original-expandida",
    stem: "Qual a principal diferença conceitual entre o Complexo Vermelho e o Complexo Laranja na pirâmide de Socransky?",
    options: [
      "O Complexo Laranja é composto por vírus, enquanto o Vermelho é composto por bactérias",
      "O Complexo Laranja inclui espécies consideradas 'pontes' ou precursoras, associadas a estágios intermediários, enquanto o Vermelho representa o ápice da pirâmide, associado a doença estabelecida e mais grave",
      "Não há diferença; os termos são sinônimos para o mesmo grupo de bactérias",
      "O Complexo Vermelho é encontrado apenas em saúde periodontal, nunca em doença",
      "O Complexo Laranja é mais patogênico que o Vermelho em todas as situações"
    ],
    correct: 1,
    hint: "Pense na pirâmide como uma sequência de colonização: quem vem 'no meio' (ponte) e quem está 'no topo' (consequência final)?",
    comment: "Na pirâmide de Socransky, o Complexo Laranja (incluindo espécies como Fusobacterium nucleatum, Prevotella intermedia, Campylobacter rectus) ocupa uma posição intermediária, funcionando como 'ponte' entre os complexos iniciais (amarelo, verde, púrpura) e o Complexo Vermelho. A colonização pelo Complexo Laranja frequentemente precede e favorece o estabelecimento do Complexo Vermelho, que está no ápice da pirâmide e é o mais fortemente associado a parâmetros clínicos de doença avançada (profundidade de bolsa, sangramento)."
  },
  {
    id: 42,
    module: 3,
    origin: "original-expandida",
    stem: "A presença de Treponema denticola no biofilme subgengival está associada a qual característica morfológica observada na sucessão microbiana do estudo de Löe?",
    options: [
      "Cocos Gram-positivos da fase inicial",
      "Espiroquetas, que surgem nas fases mais avançadas de acúmulo de placa",
      "Fungos filamentosos da fase de saúde",
      "Bastonetes Gram-positivos da fase inicial",
      "Não há relação entre Treponema denticola e morfologia bacteriana"
    ],
    correct: 1,
    hint: "Treponema é, morfologicamente, um gênero de espiroquetas.",
    comment: "Treponema denticola, membro do Complexo Vermelho, é morfologicamente uma espiroqueta — e o surgimento de espiroquetas é justamente uma das características da fase mais avançada da sucessão microbiana descrita no estudo de Löe (junto com formas filamentosas e bacilos Gram-negativos), conectando o achado morfológico clássico do estudo experimental com a microbiologia específica de Socransky."
  },
  {
    id: 43,
    module: 3,
    origin: "original-expandida",
    stem: "Sobre Aggregatibacter actinomycetemcomitans (Aa), assinale a alternativa correta:",
    options: [
      "Pertence ao Complexo Vermelho de Socransky",
      "É classicamente associada a formas de periodontite com início precoce/rápida progressão (anteriormente descritas como 'agressivas'), especialmente em pacientes jovens",
      "É um fungo, não uma bactéria",
      "Não possui qualquer relevância clínica em periodontia",
      "É o principal componente do Complexo Laranja"
    ],
    correct: 1,
    hint: "Aa não está em nenhum dos complexos 'centrais' de Socransky (é frequentemente posicionada separadamente), mas tem forte associação clínica com periodontite de início precoce.",
    comment: "Aggregatibacter actinomycetemcomitans (Aa) é classicamente associada a periodontites de início precoce e rápida progressão em pacientes jovens (anteriormente descritas como 'periodontite agressiva localizada', hoje reclassificadas dentro do espectro Estágio/Grau, frequentemente Grau C). Na classificação original de Socransky, Aa não se encaixa perfeitamente nos complexos coloridos centrais, sendo frequentemente discutida separadamente devido a essa associação clínica distinta."
  },
  {
    id: 44,
    module: 3,
    origin: "original-expandida",
    stem: "O conceito de 'patógeno-chave' (keystone pathogen), atribuído principalmente a P. gingivalis, propõe que:",
    options: [
      "A bactéria precisa estar em altíssima abundância para causar dano, agindo de forma puramente quantitativa",
      "Mesmo em baixa abundância relativa, a bactéria pode reorganizar toda a comunidade microbiana e desregular a resposta imune do hospedeiro, promovendo disbiose",
      "A bactéria é inofensiva e nunca associada à doença periodontal",
      "O conceito se aplica exclusivamente a vírus periodontais",
      "Apenas bactérias Gram-positivas podem ser 'patógenos-chave'"
    ],
    correct: 1,
    hint: "'Chave' sugere um efeito desproporcional ao 'tamanho' (abundância) — como uma chave que abre uma porta grande sem ser grande ela mesma.",
    comment: "O conceito de keystone pathogen (Hajishengallis e colaboradores) descreve organismos que, mesmo em baixa abundância, exercem efeito desproporcional sobre a comunidade microbiana e sobre a resposta imune do hospedeiro — por exemplo, P. gingivalis pode modular receptores do sistema imune de forma a permitir que toda a comunidade evite a eliminação, promovendo disbiose e inflamação. Isso reforça que a periodontite não depende apenas da 'quantidade total' de bactérias, mas da presença e atividade de espécies-chave específicas."
  },
  {
    id: 45,
    module: 3,
    origin: "original-expandida",
    stem: "Em relação aos métodos de identificação microbiológica em periodontia (ex.: técnicas de hibridização DNA-DNA usadas nos estudos de Socransky), qual a principal limitação prática para uso rotineiro na clínica?",
    options: [
      "Custo, tempo de processamento e disponibilidade limitada, tornando o diagnóstico clínico (parâmetros periodontais) o padrão para a maioria dos casos, reservando-se exames microbiológicos para situações específicas",
      "Essas técnicas são totalmente gratuitas e instantâneas, sendo usadas em 100% das consultas",
      "Não existe qualquer limitação; são o padrão-ouro obrigatório para todo diagnóstico periodontal",
      "São proibidas por lei em qualquer país",
      "Substituem completamente a sondagem periodontal em todos os contextos clínicos"
    ],
    correct: 0,
    hint: "Pense em viabilidade prática: por que, mesmo conhecendo os complexos microbianos, a sondagem periodontal continua sendo o exame de rotina?",
    comment: "Embora os estudos de Socransky e a identificação de complexos microbianos tenham valor científico fundamental para entender a etiopatogenia, exames microbiológicos (hibridização DNA-DNA, PCR, sequenciamento) têm custo elevado, tempo de processamento maior e disponibilidade limitada na prática clínica geral. Por isso, o diagnóstico e monitoramento periodontal de rotina continuam baseados primariamente em parâmetros clínicos (sondagem, sangramento, radiografias), reservando-se testes microbiológicos para casos selecionados (ex.: periodontites refratárias, pesquisa). NOTA: esta é uma consideração de aplicabilidade prática, podendo variar conforme contexto institucional/recursos disponíveis."
  },
  {
    id: 46,
    module: 3,
    origin: "original-expandida",
    stem: "Assinale a alternativa correta sobre a relação entre os 'complexos' de Socransky e a profundidade de bolsa periodontal:",
    options: [
      "Não existe associação entre complexos microbianos e profundidade de bolsa",
      "De forma geral, complexos como o Vermelho (e, em menor grau, o Laranja) tendem a estar associados a sítios com maior profundidade de bolsa e sangramento, enquanto complexos como o Amarelo e o Verde são mais associados a sítios saudáveis ou de saúde gengival",
      "O Complexo Amarelo é o único associado a bolsas profundas",
      "Todos os complexos têm distribuição idêntica, independente da condição clínica do sítio",
      "O Complexo Roxo é o mais associado à progressão da periodontite, superando o Vermelho"
    ],
    correct: 1,
    hint: "Pense na pirâmide como um gradiente de associação com doença: da base (saúde) ao topo (doença avançada).",
    comment: "Os estudos de Socransky associaram estatisticamente diferentes complexos microbianos a diferentes condições clínicas: complexos posicionados na base da pirâmide (como Amarelo — Streptococcus — e Verde) tendem a ser mais prevalentes em sítios de saúde gengival ou doença leve, enquanto o Complexo Vermelho (e, com associação intermediária, o Laranja) tende a predominar em sítios com maior profundidade de bolsa e sangramento à sondagem, refletindo maior atividade de doença."
  },
  {
    id: 47,
    module: 3,
    origin: "original-expandida",
    stem: "Sobre Tannerella forsythia, membro do Complexo Vermelho, é correto afirmar que:",
    options: [
      "É uma bactéria Gram-positiva aeróbia estrita",
      "É uma bactéria Gram-negativa anaeróbia, associada a bolsas periodontais profundas e perda de inserção",
      "É o principal componente do biofilme supragengival em condições de saúde",
      "Não possui qualquer fator de virulência conhecido",
      "É classificada no Complexo Amarelo, não no Vermelho"
    ],
    correct: 1,
    hint: "Membros do Complexo Vermelho compartilham características gerais: Gram-negativas e anaeróbias, associadas a doença avançada.",
    comment: "Tannerella forsythia, assim como os demais membros do Complexo Vermelho (P. gingivalis e T. denticola), é uma bactéria Gram-negativa anaeróbia, com fatores de virulência (proteases, entre outros) que contribuem para a destruição tecidual e está fortemente associada a bolsas periodontais profundas e perda de inserção em periodontite estabelecida."
  },
  {
    id: 48,
    module: 3,
    origin: "original-expandida",
    stem: "Qual a relação entre a 'translocação bacteriana' (mencionada no guia em relação ao controle químico) e reservatórios extradentários como o dorso da língua?",
    options: [
      "Bactérias periodontopatogênicas podem colonizar reservatórios extradentários (dorso da língua, amígdalas, mucosa) e recolonizar sítios dentários após a raspagem, justificando o uso de controle químico nesses sítios",
      "A língua é estéril e nunca abriga bactérias periodontopatogênicas",
      "A translocação ocorre apenas de dentes para a língua, nunca o inverso",
      "O conceito de translocação não tem qualquer aplicação no controle de biofilme",
      "Apenas vírus realizam translocação entre sítios orais"
    ],
    correct: 0,
    hint: "Conecte com a justificativa do guia para o uso de antissépticos na língua: 'evitar a translocação bacteriana para os sítios dentários'.",
    comment: "Reservatórios extradentários — especialmente o dorso da língua, devido à sua superfície papilar que aumenta a área de retenção — podem abrigar espécies periodontopatogênicas. Após a raspagem subgengival (que reduz drasticamente a carga bacteriana nos sítios dentários), essas bactérias podem 'retranslocar' desses reservatórios para os sítios tratados, comprometendo o resultado. Por isso, o controle químico (ex.: bochechos com clorexidina, abrangendo a cavidade oral como um todo, incluindo a língua) é recomendado como adjuvante para reduzir esses reservatórios."
  },
  {
    id: 49,
    module: 3,
    origin: "original-expandida",
    stem: "Sobre a relação entre Complexo Vermelho e sangramento à sondagem (SS), qual afirmação é mais precisa?",
    options: [
      "O Complexo Vermelho está associado estatisticamente ao SS, mas isso não estabelece, isoladamente, uma relação de causalidade direta e exclusiva em todos os pacientes — outros fatores do hospedeiro também influenciam o SS",
      "SS é causado exclusivamente e diretamente por P. gingivalis, sem qualquer outro fator envolvido",
      "Não existe qualquer associação documentada entre Complexo Vermelho e SS",
      "SS é puramente um fenômeno mecânico, sem qualquer base microbiológica",
      "O Complexo Amarelo é o principal determinante do SS"
    ],
    correct: 0,
    hint: "Pense na diferença entre 'associação estatística' (correlação) e 'causalidade direta e exclusiva' — qual delas é cientificamente mais defensável?",
    comment: "Os estudos de Socransky estabeleceram associações estatísticas robustas entre o Complexo Vermelho e parâmetros clínicos como sangramento à sondagem e profundidade de bolsa. No entanto, afirmar causalidade direta e exclusiva de uma única espécie seria uma simplificação excessiva: o SS resulta de um processo inflamatório multifatorial, envolvendo a resposta vascular e imune do hospedeiro, não apenas a presença bacteriana isolada. A alternativa correta reflete essa nuance — associação robusta, mas não determinismo causal isolado — coerente com o princípio de diferenciar fatos estabelecidos de simplificações."
  },
  {
    id: 50,
    module: 3,
    origin: "original-expandida",
    stem: "Em uma questão de prova que afirme 'a periodontite é causada exclusivamente por Porphyromonas gingivalis, e sua eliminação garante cura definitiva em 100% dos casos', essa afirmação deve ser considerada:",
    options: [
      "Verdadeira, pois P. gingivalis é o único patógeno periodontal relevante",
      "Falsa, pois simplifica excessivamente a etiologia poligênica/polimicrobiana da periodontite e ignora o papel do hospedeiro e de outros membros da comunidade microbiana",
      "Verdadeira, mas apenas para pacientes acima de 60 anos",
      "Falsa, pois P. gingivalis não tem qualquer relação com periodontite",
      "Parcialmente verdadeira, pois aplica-se a 50% dos casos exatamente"
    ],
    correct: 1,
    hint: "Compare com o conceito de 'agente etiológico necessário, mas não suficiente isoladamente' visto no Módulo 1.",
    comment: "Essa afirmação seria FALSA por simplificação excessiva (overclaiming): embora P. gingivalis seja um patógeno-chave fortemente associado à periodontite, a doença é multifatorial — depende da disbiose de toda a comunidade microbiana (não de uma única espécie) e, crucialmente, da resposta imune-inflamatória do hospedeiro (modulada por genética, tabagismo, diabetes etc.). Não existe garantia de 'cura definitiva em 100% dos casos' apenas pela eliminação de uma espécie, pois a periodontite é uma doença crônica multifatorial cujo controle (não 'cura' no sentido de erradicação completa do risco) depende de múltiplas intervenções contínuas."
  },
  {
    id: 51,
    module: 3,
    origin: "original-expandida",
    stem: "Sobre a nomenclatura 'Complexo Vermelho', 'Laranja', 'Amarelo' etc. proposta por Socransky, é correto afirmar que:",
    options: [
      "As cores representam a coloração real das colônias bacterianas em meio de cultura visualizadas a olho nu",
      "As cores são uma convenção visual/didática usada para representar, em diagramas (ex.: a 'pirâmide microbiana'), agrupamentos estatísticos de espécies que tendem a coexistir e se associar a diferentes níveis de severidade clínica",
      "As cores indicam a cor da gengiva afetada por cada complexo",
      "Não há qualquer convenção de cores nos estudos de Socransky",
      "As cores indicam o pH do biofilme em cada complexo"
    ],
    correct: 1,
    hint: "Pense em por que o guia chama isso de 'Pirâmide Microbiana' — é uma representação visual/conceitual, não uma observação direta de cor das bactérias.",
    comment: "A denominação por cores (Vermelho, Laranja, Amarelo, Verde, Roxo, etc.) é uma convenção visual/didática criada para representar, de forma esquemática (a 'pirâmide microbiana'), clusters estatísticos de espécies que tendem a coexistir no biofilme subgengival e que se correlacionam com diferentes graus de saúde/doença periodontal. Não se refere à cor real das colônias bacterianas nem a qualquer característica visual direta da boca do paciente — é uma ferramenta conceitual para ensino e pesquisa."
  },
  {
    id: 52,
    module: 3,
    origin: "original-expandida",
    stem: "Qual a importância prática, para o cirurgião-dentista clínico, de conhecer os complexos de Socransky, mesmo sem realizar testes microbiológicos de rotina?",
    options: [
      "Nenhuma; o conhecimento é puramente acadêmico e sem qualquer aplicação prática",
      "Compreender a sucessão microbiana e os complexos ajuda a fundamentar a lógica do tratamento mecânico (que visa desorganizar o biofilme e reduzir a carga de patógenos do Complexo Vermelho) e do controle químico adjuvante, além de embasar a comunicação com o paciente sobre a natureza infecciosa da doença",
      "Permite ao dentista prescrever antibióticos sistêmicos para todos os pacientes com periodontite, sem necessidade de raspagem",
      "É necessário apenas para preencher formulários administrativos",
      "Serve apenas para nomear instrumentos cirúrgicos"
    ],
    correct: 1,
    hint: "Pense em como o conhecimento microbiológico se traduz em justificativa para condutas terapêuticas (mecânica + química).",
    comment: "Embora a maioria dos clínicos não solicite testes de identificação microbiana de rotina, o conhecimento dos complexos de Socransky fundamenta racionalmente por que a terapia mecânica (raspagem e alisamento radicular) é a base do tratamento — ela desorganiza o biofilme e reduz a carga de patógenos do Complexo Vermelho — e por que adjuvantes químicos (clorexidina) e atenção a reservatórios (língua) são recomendados em casos específicos. Também fortalece a comunicação com o paciente sobre a natureza infecciosa/biofilme-dependente da doença, reforçando a adesão à higiene domiciliar."
  },
  {
    id: 53,
    module: 3,
    origin: "original-expandida",
    stem: "Assinale a alternativa que representa corretamente uma limitação do modelo dos 'complexos' de Socransky frente ao conhecimento microbiológico atual:",
    options: [
      "O modelo é absolutamente definitivo e não pode ser revisado por novas tecnologias",
      "Técnicas modernas de sequenciamento (ex.: metagenômica) revelaram uma diversidade microbiana subgengival muito maior do que a capturada pelas técnicas de hibridização DNA-DNA originais, sugerindo que o modelo de 'complexos' é uma simplificação útil, mas incompleta, da real complexidade do microbioma periodontal",
      "O modelo nunca foi baseado em dados reais, sendo puramente teórico desde o início",
      "Não existem limitações conhecidas; o modelo é universalmente aceito sem ressalvas",
      "O modelo de Socransky foi totalmente refutado e abandonado pela comunidade científica"
    ],
    correct: 1,
    hint: "Pense em como a evolução das tecnologias de sequenciamento genético tende a revelar 'mais' do que técnicas anteriores baseadas em sondas específicas (hibridização).",
    comment: "O modelo de complexos de Socransky foi construído com base em técnicas de hibridização DNA-DNA em checkerboard, que dependem de sondas para espécies pré-selecionadas — não capturando toda a diversidade microbiana. Técnicas modernas de sequenciamento de nova geração (NGS) e metagenômica revelaram centenas de táxons adicionais no microbioma subgengival, incluindo espécies não cultiváveis. Isso não invalida o valor histórico e didático do modelo de complexos (que continua sendo cobrado em provas e útil conceitualmente), mas o caracteriza como uma simplificação útil — não como retrato completo e definitivo da comunidade microbiana periodontal. Esta é uma área de pesquisa em evolução."
  },

  // ===================== MÓDULO 4: INSTRUMENTAL E SONDAGEM — Q54-73 =====================
  {
    id: 54,
    module: 4,
    origin: "original-guia",
    stem: "Qual a pressão de sondagem ideal recomendada durante o exame periodontal com sonda manual?",
    options: [
      "0,10 N a 0,15 N",
      "0,25 N a 0,30 N",
      "0,50 N a 0,75 N",
      "1,0 N a 1,5 N",
      "Não há recomendação de força, apenas de profundidade"
    ],
    correct: 1,
    hint: "É um dos '10 Fatos Inegociáveis' do guia.",
    comment: "A força de sondagem recomendada está entre 0,25 N e 0,30 N — suficiente para detectar a resistência dos tecidos sem causar trauma ou penetração além do epitélio juncional em tecidos sadios. Forças excessivas podem gerar leituras de profundidade de sondagem falsamente aumentadas e desconforto/sangramento iatrogênico, comprometendo a interpretação clínica."
  },
  {
    id: 55,
    module: 4,
    origin: "original-guia",
    stem: "Qual sonda periodontal é caracterizada por marcações milimétricas de 1 em 1 mm até 15 mm, sendo a sonda de escolha para pesquisas e exames rigorosos?",
    options: [
      "Sonda de Nabers",
      "Sonda UNC-15 (Carolina do Norte)",
      "Sonda Williams",
      "Sonda Marquis",
      "Sonda OMS (PSR)"
    ],
    correct: 1,
    hint: "O nome da sonda remete a uma universidade norte-americana (North Carolina).",
    comment: "A sonda UNC-15 (University of North Carolina) apresenta marcações de 1 em 1 mm, contínuas, até 15 mm — permitindo leituras mais precisas que sondas com marcações em intervalos maiores (ex.: Williams, com marcações em 1, 2, 3, 5, 7, 8, 9, 10mm). Por essa precisão, é a sonda preferida em protocolos de pesquisa e exames periodontais rigorosos."
  },
  {
    id: 56,
    module: 4,
    origin: "original-guia",
    stem: "Qual sonda é específica para o diagnóstico de lesões de furca, apresentando design curvo e ponta romba?",
    options: [
      "Sonda UNC-15",
      "Sonda Williams",
      "Sonda de Nabers",
      "Sonda Marquis",
      "Sonda OMS"
    ],
    correct: 2,
    hint: "É a sonda citada na questão sobre 'diagnóstico de Lesões de Furca' no simulado original do guia.",
    comment: "A Sonda de Nabers possui design curvo e ponta romba, especificamente projetada para acessar e explorar a entrada e extensão de lesões de furca (áreas de bifurcação/trifurcação radicular) — regiões de difícil acesso para sondas retas convencionais. É o instrumento de escolha para classificar o grau de envolvimento de furca (Graus I, II, III)."
  },
  {
    id: 57,
    module: 4,
    origin: "original-guia",
    stem: "Em relação à classificação de envolvimento de furca, o Grau 2 é definido por:",
    options: [
      "Perda óssea horizontal menor que 1/3 da largura do dente",
      "Perda óssea horizontal maior que 1/3, mas que não atravessa de lado a lado a área de furca",
      "Sonda atravessa totalmente a área de furca, de lado a lado",
      "Ausência completa de perda óssea na região de furca",
      "Mobilidade dentária associada obrigatória"
    ],
    correct: 1,
    hint: "Compare com Grau 1 (<1/3) e Grau 3 (atravessa totalmente) — Grau 2 é o intermediário.",
    comment: "O envolvimento de furca Grau 2 é caracterizado por perda óssea horizontal que excede 1/3 da largura do dente na região de furca, mas que não atravessa completamente de um lado ao outro (não há comunicação total entre as entradas da furca). Isso o diferencia do Grau 1 (<1/3) e do Grau 3 (comunicação total, sonda atravessa de lado a lado)."
  },
  {
    id: 58,
    module: 4,
    origin: "original-guia",
    stem: "Qual a principal diferença de design entre as curetas Gracey (específicas) e McCall (universais)?",
    options: [
      "Gracey: 90°, dois bordos cortantes; McCall: 70°, um bordo cortante",
      "Gracey: 70°, um bordo cortante (o mais baixo); McCall: 90°, dois bordos cortantes",
      "Ambas possuem exatamente o mesmo ângulo e número de bordos cortantes",
      "Gracey não possui bordo cortante; apenas McCall corta",
      "McCall é específica para anteriores; Gracey é universal"
    ],
    correct: 1,
    hint: "Gracey = específica = 1 bordo; McCall = universal = 2 bordos. O ângulo de Gracey é menor que o de McCall.",
    comment: "As curetas Gracey, por serem específicas para determinadas superfícies/regiões dentárias, possuem ângulo de corte de 70° em relação à haste e apenas um bordo cortante (o mais baixo/inferior da lâmina). Já as curetas McCall, sendo universais (utilizáveis em múltiplas superfícies com a mesma cureta, ajustando a angulação de trabalho), possuem ângulo de 90° e dois bordos cortantes. Essa diferença de design reflete a filosofia de cada sistema: especificidade anatômica (Gracey) vs. versatilidade (McCall)."
  },
  {
    id: 59,
    module: 4,
    origin: "original-guia",
    stem: "Quais curetas Gracey são indicadas para a face mesial de dentes posteriores?",
    options: [
      "5/6",
      "7/8",
      "11/12",
      "13/14",
      "1/2"
    ],
    correct: 2,
    hint: "É um dos 'Top 10 Fatos Inegociáveis': '11/12 (Mesial) e 13/14 (Distal)'.",
    comment: "As curetas Gracey 11/12 são indicadas para a face mesial de dentes posteriores, enquanto as 13/14 são indicadas para a face distal. Esse par (11/12 e 13/14) trabalha em conjunto para acesso às superfícies proximais de posteriores, complementando as 7/8 (faces livres/vestibular e lingual) e as 5/6 (anteriores e pré-molares)."
  },
  {
    id: 60,
    module: 4,
    origin: "original-guia",
    stem: "Qual cureta universal é descrita como versátil para múltiplas faces, identificada pelos números 13-14 e 17-18?",
    options: [
      "Gracey 5/6",
      "Gracey 7/8",
      "McCall 13-14 e 17-18",
      "Sonda de Nabers",
      "Gracey 11/12"
    ],
    correct: 2,
    hint: "Releia a seção 'Curetas McCall (Universais)' do guia.",
    comment: "As curetas McCall 13-14 e 17-18 são descritas no guia como versáteis para múltiplas faces, exemplificando a filosofia de cureta universal: um mesmo desenho (90°, dois bordos cortantes) pode ser adaptado, por meio da técnica de instrumentação (ajuste do ângulo de trabalho da lâmina em relação à superfície dental), para diferentes regiões e superfícies, em contraste com a especificidade anatômica fixa das Gracey."
  },
  {
    id: 61,
    module: 4,
    origin: "original-guia",
    stem: "Sobre a classificação de mobilidade dentária, o Grau 0 corresponde a:",
    options: [
      "Mobilidade horizontal acentuada associada a mobilidade vertical",
      "Mobilidade horizontal maior que 1mm",
      "Mobilidade fisiológica, entre 0,1 e 0,2mm",
      "Ausência total de qualquer movimento, mesmo sob força extrema",
      "Mobilidade exclusivamente vertical, sem componente horizontal"
    ],
    correct: 2,
    hint: "Grau 0 = 'normal'/fisiológico — todo dente tem uma micromobilidade mínima por causa do ligamento periodontal.",
    comment: "A mobilidade Grau 0 representa a mobilidade fisiológica normal de qualquer dente, decorrente da resiliência do ligamento periodontal, situando-se entre 0,1 e 0,2mm. Não corresponde a 'ausência total' de movimento (o que seria anormal/ankilose), mas sim ao padrão esperado em dentes saudáveis. É o ponto de referência para identificar mobilidade patológica (Graus 1-3)."
  },
  {
    id: 62,
    module: 4,
    origin: "original-guia",
    stem: "Mobilidade dentária Grau 3 caracteriza-se por:",
    options: [
      "Mobilidade fisiológica (0,1-0,2mm), sem componente vertical",
      "Mobilidade horizontal de até 1mm, sem componente vertical",
      "Mobilidade horizontal acentuada associada a mobilidade vertical (intrusão)",
      "Mobilidade exclusivamente horizontal maior que 1mm, sem qualquer componente vertical",
      "Ausência de mobilidade detectável"
    ],
    correct: 2,
    hint: "Grau 3 é o mais grave — envolve dois 'eixos' de movimento (horizontal E vertical), não apenas um.",
    comment: "A mobilidade Grau 3 é o grau mais avançado, caracterizado por mobilidade horizontal acentuada (geralmente bem superior a 1mm) associada a mobilidade vertical, ou seja, o dente pode ser deslocado (intrudido) no próprio alvéolo sob pressão axial. Isso indica perda extensa de suporte periodontal em múltiplas direções, geralmente correlacionado com Estágios avançados de periodontite (III/IV)."
  },
  {
    id: 63,
    module: 4,
    origin: "original-expandida",
    stem: "Em relação à diferença entre profundidade de sondagem (PS) e nível de inserção clínica (NIC), assinale a alternativa correta:",
    options: [
      "PS e NIC são sempre numericamente idênticos, sendo termos sinônimos",
      "PS é medida da margem gengival até o fundo da bolsa; NIC é medida de um ponto fixo (junção cemento-esmalte, JCE) até o fundo da bolsa, sendo influenciado por recessão ou hiperplasia gengival",
      "NIC é medido apenas em radiografias, nunca clinicamente",
      "PS é sempre maior que NIC, em qualquer situação clínica",
      "NIC não tem relevância para o estadiamento da periodontite"
    ],
    correct: 1,
    hint: "Pense em por que o NIC, e não a PS isolada, é o critério usado na Tabela 1 (Estágio) — qual a vantagem de um 'ponto fixo de referência'?",
    comment: "A profundidade de sondagem (PS) é medida da margem gengival livre até o fundo do sulco/bolsa — um ponto de referência que pode variar com edema (hiperplasia) ou recessão gengival, sem necessariamente refletir perda real de suporte. Já o nível de inserção clínica (NIC) é medido a partir de um ponto fixo anatômico — a junção cemento-esmalte (JCE) — até o fundo da bolsa, refletindo de forma mais fiel a perda real de suporte periodontal (inserção conjuntiva/óssea). Por isso, o NIC (não a PS isolada) é o parâmetro utilizado na Tabela 1 para estadiamento da periodontite: em casos de recessão, a PS pode ser pequena mesmo com NIC elevado (perda significativa de inserção)."
  },
  {
    id: 64,
    module: 4,
    origin: "original-expandida",
    stem: "Um dente apresenta margem gengival 2mm coronal à JCE (hiperplasia/pseudobolsa) e profundidade de sondagem de 5mm. Qual o NIC?",
    options: [
      "5mm (igual à PS)",
      "3mm (PS - margem coronal à JCE)",
      "7mm (PS + margem coronal à JCE)",
      "2mm (apenas a posição da margem)",
      "Não é possível calcular sem radiografia"
    ],
    correct: 1,
    hint: "Se a margem gengival está CORONAL à JCE (acima do ponto de referência), o NIC real é MENOR que a PS aparente — subtraia.",
    comment: "Quando a margem gengival está coronal à JCE (situação de hiperplasia/pseudobolsa, comum em gengivite), parte da profundidade de sondagem 'aparente' corresponde a tecido gengival edemaciado acima do ponto de referência fixo (JCE), não a perda real de inserção. NIC = PS − distância da margem gengival à JCE (quando a margem está coronal à JCE) = 5mm − 2mm = 3mm. Esse cálculo é essencial para não sobrestimar a gravidade em casos de hiperplasia gengival (ex.: gengivite induzida por medicamentos)."
  },
  {
    id: 65,
    module: 4,
    origin: "original-expandida",
    stem: "Um dente apresenta recessão gengival de 3mm (margem apical à JCE) e profundidade de sondagem de 4mm. Qual o NIC?",
    options: [
      "1mm (PS - recessão)",
      "4mm (igual à PS, ignorando a recessão)",
      "7mm (PS + recessão)",
      "3mm (apenas a recessão)",
      "Não é possível calcular"
    ],
    correct: 2,
    hint: "Se a margem está APICAL à JCE (recessão, abaixo do ponto de referência), o NIC real é MAIOR que a PS aparente — some.",
    comment: "Em situações de recessão gengival (margem gengival apical à JCE), o NIC é igual à PS somada à magnitude da recessão, pois a perda de inserção inclui tanto a profundidade da bolsa/sulco quanto a porção de raiz exposta acima da margem gengival até a JCE: NIC = PS + recessão = 4mm + 3mm = 7mm. Isso explica por que pacientes com recessão acentuada podem ter PS aparentemente baixa (ex.: 4mm, não seria considerado bolsa profunda isoladamente), mas NIC elevado (7mm), compatível com periodontite em estágio mais avançado — reforçando por que o NIC, e não a PS isolada, é usado no estadiamento."
  },
  {
    id: 66,
    module: 4,
    origin: "original-expandida",
    stem: "Sobre o uso da Sonda de Nabers no diagnóstico de furca, assinale a afirmativa correta:",
    options: [
      "É utilizada apenas para medir profundidade de sondagem em superfícies proximais retas, nunca em furcas",
      "Seu design curvo permite acesso à entrada da furca, possibilitando avaliar a extensão horizontal da perda óssea na região de bifurcação/trifurcação radicular, fundamentando a classificação em Graus I, II ou III",
      "É contraindicada em qualquer paciente com periodontite",
      "Substitui completamente a sonda UNC-15 em todos os exames periodontais de rotina",
      "Não possui qualquer relação com a classificação de envolvimento de furca"
    ],
    correct: 1,
    hint: "Pense na função específica desta sonda — ela é complementar, não substituta, da sonda de uso geral (UNC-15).",
    comment: "A Sonda de Nabers, com seu design curvo e ponta romba, é especificamente utilizada para explorar a região de furca (bi/trifurcação radicular) em dentes multirradiculares — permitindo detectar a entrada da furca e estimar a extensão da perda óssea horizontal nessa região, fundamentando a classificação em Grau I (<1/3), Grau II (>1/3, sem comunicação total) ou Grau III (comunicação total). Ela é complementar à sondagem periodontal de rotina (UNC-15), não substituta, sendo usada especificamente quando há suspeita ou confirmação de envolvimento de furca."
  },
  {
    id: 67,
    module: 4,
    origin: "original-expandida",
    stem: "Em relação à instrumentação periodontal, qual a principal razão para a existência de um 'set' completo de curetas Gracey (5/6, 7/8, 11/12, 13/14), em vez de uma única cureta universal?",
    options: [
      "Razões puramente estéticas, sem fundamento clínico",
      "Cada par de Gracey possui angulação específica da lâmina em relação à haste, otimizada para o acesso e adaptação a superfícies anatômicas específicas (anteriores, faces livres de posteriores, mesial/distal de posteriores), maximizando a eficiência de remoção de biofilme/cálculo com menor trauma",
      "Porque curetas universais são proibidas em todos os países",
      "Apenas para aumentar o custo do instrumental, sem benefício clínico",
      "Porque cada Gracey serve para um dente específico numerado (dente 5, 6, 7, etc.)"
    ],
    correct: 1,
    hint: "A numeração das Gracey não corresponde à numeração dos dentes — pense na lógica de 'angulação pré-ajustada para cada região anatômica'.",
    comment: "O conjunto de curetas Gracey foi desenvolvido com angulações específicas de lâmina pré-ajustadas para cada região anatômica (5/6 para anteriores e pré-molares; 7/8 para faces vestibular/lingual de posteriores; 11/12 para mesial de posteriores; 13/14 para distal de posteriores), permitindo que o operador alcance e adapte a lâmina ao contorno radicular com a angulação de corte correta (70°) sem necessidade de reposicionamentos extremos do instrumento — o que aumenta a eficiência e reduz o trauma tecidual, especialmente em bolsas profundas e áreas de difícil acesso, em comparação a tentar usar uma única cureta universal em todas as superfícies."
  },
  {
    id: 68,
    module: 4,
    origin: "original-expandida",
    stem: "Um paciente apresenta mobilidade dentária de 1,5mm no sentido horizontal, sem componente vertical. Qual o Grau de mobilidade?",
    options: [
      "Grau 0",
      "Grau 1",
      "Grau 2",
      "Grau 3",
      "Não classificável sem avaliação radiográfica"
    ],
    correct: 2,
    hint: "Grau 1 é 'até 1mm'; 1,5mm já excede esse limite, mas não há componente vertical (que definiria Grau 3).",
    comment: "Mobilidade de 1,5mm no sentido horizontal excede o limite do Grau 1 (até 1mm) e se classifica como Grau 2 (>1mm no sentido horizontal), desde que não haja componente vertical associado (que caracterizaria Grau 3). Esse tipo de questão exige discriminar com precisão os limiares numéricos entre Graus 1 e 2, frequentemente confundidos."
  },
  {
    id: 69,
    module: 4,
    origin: "original-expandida",
    stem: "Sobre o uso de instrumentos ultrassônicos (ultrassom periodontal) em comparação às curetas manuais, qual afirmação é mais equilibrada e tecnicamente correta?",
    options: [
      "Instrumentos ultrassônicos substituem totalmente as curetas manuais em todos os contextos, tornando estas obsoletas",
      "Curetas manuais e instrumentos ultrassônicos podem ser complementares: o ultrassom é eficiente para remoção de biofilme/cálculo em áreas de acesso e desbridamento geral, enquanto curetas manuais (ex.: Gracey) permitem maior tato/sensibilidade tátil para alisamento radicular fino em áreas específicas e detecção de irregularidades residuais",
      "Curetas manuais nunca devem ser usadas em conjunto com ultrassom, sob qualquer circunstância",
      "Instrumentos ultrassônicos não têm qualquer indicação em periodontia",
      "Apenas curetas manuais podem ser usadas em pacientes com marca-passo"
    ],
    correct: 1,
    hint: "Pense em 'eficiência de remoção em massa' vs. 'sensibilidade tátil fina' — cada tecnologia tem um ponto forte diferente.",
    comment: "A literatura atual não indica superioridade absoluta de uma técnica sobre a outra em todos os cenários; muitos protocolos clínicos combinam ambas: instrumentos ultrassônicos para desbridamento inicial mais eficiente (especialmente em remoção de grandes depósitos de cálculo), e curetas manuais para refinamento tátil, alisamento radicular em áreas críticas e detecção de rugosidades residuais que o ultrassom pode não eliminar completamente. NOTA: pacientes com marca-passos cardíacos antigos podiam ter restrição ao uso de ultrassom magnetostrictivo; marca-passos modernos geralmente são blindados, mas a avaliação individual com a equipe médica é prudente — este é um ponto de cautela clínica, não uma contraindicação absoluta universal."
  },
  {
    id: 70,
    module: 4,
    origin: "original-expandida",
    stem: "Em relação à sonda periodontal tipo OMS/PSR (Periodontal Screening and Recording), qual sua principal característica e finalidade?",
    options: [
      "Possui marcações de 1 em 1mm até 20mm, sendo idêntica à UNC-15",
      "Possui uma esfera na ponta e uma área colorida (geralmente entre 3,5 e 5,5mm), sendo utilizada para triagem rápida (screening) da população, não para diagnóstico detalhado individual",
      "É usada exclusivamente para anestesia intraligamentar",
      "Não possui qualquer marcação, sendo puramente tátil",
      "É a sonda recomendada para pesquisas científicas detalhadas, substituindo a UNC-15"
    ],
    correct: 1,
    hint: "PSR = 'Screening' (triagem), não exame detalhado — pense em uma sonda 'simplificada' para identificar rapidamente quem precisa de exame completo.",
    comment: "A sonda OMS/PSR possui uma ponta esférica (que reduz o risco de trauma e facilita a detecção de cálculo subgengival) e uma faixa colorida codificada (tipicamente entre 3,5 e 5,5mm), permitindo classificar rapidamente o sextante examinado em códigos de triagem (0 a 4). É uma ferramenta de rastreamento populacional/triagem inicial, não substituindo o exame periodontal completo com sonda milimetrada (como a UNC-15) quando indicado um diagnóstico detalhado."
  },
  {
    id: 71,
    module: 4,
    origin: "original-expandida",
    stem: "Considerando a relação entre força de sondagem excessiva (>0,5N) e os resultados clínicos, qual o principal risco?",
    options: [
      "Nenhum risco; força maior sempre melhora a precisão do exame",
      "Penetração da sonda através do epitélio juncional em direção ao tecido conjuntivo, gerando leituras de profundidade de sondagem superestimadas e desconforto/sangramento desproporcional, especialmente em tecidos inflamados",
      "Redução artificial da profundidade de sondagem registrada",
      "Cura espontânea da gengivite",
      "Aumento da precisão da sonda UNC-15 especificamente, mas não de outras sondas"
    ],
    correct: 1,
    hint: "Pense no que acontece fisicamente quando se aplica força excessiva contra um tecido inflamado e mais friável — a sonda 'para' onde encontra resistência, ou penetra além dela?",
    comment: "Forças de sondagem excessivas (acima da faixa recomendada de 0,25-0,30N) podem fazer com que a ponta da sonda penetre através do epitélio juncional (que em tecidos inflamados é mais friável/permeável) em direção ao tecido conjuntivo subjacente, resultando em medidas de profundidade de sondagem superestimadas em relação à real posição do epitélio juncional, além de causar desconforto desnecessário ao paciente e sangramento iatrogênico que pode confundir a avaliação de SS (sangramento à sondagem) como indicador de inflamação ativa."
  },
  {
    id: 72,
    module: 4,
    origin: "original-expandida",
    stem: "Em relação à classificação de furca, qual exame complementar pode auxiliar na avaliação tridimensional da extensão de uma lesão de furca, além da sondagem com Sonda de Nabers?",
    options: [
      "Radiografia periapical convencional apenas, que sempre mostra a furca com perfeita clareza em qualquer dente",
      "Tomografia computadorizada de feixe cônico (TCFC/CBCT), que permite avaliação tridimensional, superando limitações de superposição de estruturas presentes em radiografias 2D",
      "Eletromiografia",
      "Teste de vitalidade pulpar térmico",
      "Nenhum exame complementar agrega informação além da sondagem clínica"
    ],
    correct: 1,
    hint: "Pense em qual exame oferece informação tridimensional, superando a limitação de 'sobreposição' (imagens 2D) — especialmente relevante em furcas de molares superiores (3 raízes).",
    comment: "Radiografias periapicais convencionais (2D) frequentemente sofrem de superposição de estruturas radiculares, podendo mascarar ou subestimar a extensão real de uma lesão de furca (especialmente em molares superiores, com 3 raízes em posições variadas). A tomografia computadorizada de feixe cônico (TCFC/CBCT) permite reconstrução tridimensional, oferecendo melhor visualização da morfologia da furca e da extensão da perda óssea, complementando a avaliação clínica com a Sonda de Nabers. NOTA: a indicação de TCFC deve seguir o princípio ALARA (menor dose necessária), sendo reservada a casos selecionados, não rotina para toda sondagem de furca."
  },
  {
    id: 73,
    module: 4,
    origin: "original-expandida",
    stem: "Assinale a alternativa que descreve corretamente a sequência lógica de um exame periodontal completo, do ponto de vista do uso de sondas:",
    options: [
      "Usar apenas a Sonda de Nabers em toda a boca, ignorando sondagem milimetrada geral",
      "Realizar sondagem periodontal geral (ex.: com sonda milimetrada como UNC-15) em todos os sítios para registro de PS/NIC e SS; em dentes multirradiculares com suspeita de envolvimento (ex.: PS aumentada, perda óssea radiográfica na região de furca), complementar com Sonda de Nabers para classificar o grau de furca",
      "A ordem é irrelevante; qualquer sonda pode substituir qualquer outra em qualquer situação sem perda de informação",
      "Realizar apenas sondagem OMS/PSR em pacientes já diagnosticados com periodontite Estágio IV, sem sondagem milimetrada detalhada",
      "Utilizar exclusivamente radiografias, sem qualquer sondagem clínica"
    ],
    correct: 1,
    hint: "Pense em um fluxo lógico: do geral (rastreamento completo da boca) para o específico (investigação direcionada de achados suspeitos).",
    comment: "Um exame periodontal completo segue uma lógica de triagem-para-detalhamento: primeiro, sondagem milimetrada geral (UNC-15 ou similar) em todos os sítios de todos os dentes, registrando PS, NIC, SS e supuração — isso fornece a base para o estadiamento (Tabela 1). Em dentes multirradiculares onde essa sondagem geral ou a radiografia sugerem possível envolvimento de furca (ex.: PS aumentada na região de furca, radiolucidez interradicular), complementa-se com a Sonda de Nabers para classificar especificamente o grau de furca (I, II ou III), informação que pode inclusive elevar o Estágio do caso (critério de complexidade para Estágio III)."
  },

  // ===================== MÓDULO 5: CONTROLE QUÍMICO (FARMACOLOGIA) — Q74-92 =====================
  {
    id: 74,
    module: 5,
    origin: "original-guia",
    stem: "Qual agente químico é considerado o 'padrão-ouro' no controle químico do biofilme, classificado como uma bisbiguanida catiônica?",
    options: [
      "Triclosan",
      "Cloreto de Cetilpiridínio (CPC)",
      "Clorexidina (CHX)",
      "Óleos essenciais",
      "Peróxido de hidrogênio"
    ],
    correct: 2,
    hint: "É o agente com maior substantividade (12h) da tabela comparativa.",
    comment: "A Clorexidina (CHX), na concentração de 0,12%, é classificada como bisbiguanida catiônica e considerada o padrão-ouro entre os agentes químicos de controle de biofilme, principalmente devido à sua alta substantividade (cerca de 12 horas) — capacidade de permanecer ativa nos tecidos orais por tempo prolongado após a aplicação, mantendo efeito antimicrobiano sustentado."
  },
  {
    id: 75,
    module: 5,
    origin: "original-guia",
    stem: "Qual o mecanismo de ação da Clorexidina, segundo a tabela comparativa de agentes químicos?",
    options: [
      "Inibição da síntese de parede celular por betalactâmicos",
      "Rompimento de membrana celular e precipitação de proteínas",
      "Liberação de oxigênio molecular",
      "Inibição da bomba de prótons bacteriana exclusivamente",
      "Quelação de cálcio do esmalte"
    ],
    correct: 1,
    hint: "Compare com o mecanismo dos Agentes Oxidantes (liberação de oxigênio) — não confunda os dois.",
    comment: "O mecanismo de ação da Clorexidina envolve o rompimento da membrana celular bacteriana (devido à sua natureza cationica, que interage com a membrana carregada negativamente) e a precipitação de proteínas intracelulares em concentrações mais altas — resultando em efeito bacteriostático (baixas concentrações) ou bactericida (altas concentrações)."
  },
  {
    id: 76,
    module: 5,
    origin: "original-guia",
    stem: "Qual a composição típica dos 'Óleos Essenciais' utilizados como agentes antiplaca, segundo a tabela do guia?",
    options: [
      "Apenas Eucaliptol em alta concentração",
      "Mistura de Timol, Mentol e Eucaliptol",
      "Apenas Mentol puro a 100%",
      "Cloreto de Sódio e Bicarbonato",
      "Flúor e Xilitol"
    ],
    correct: 1,
    hint: "É uma combinação de três componentes citados na tabela.",
    comment: "Os óleos essenciais utilizados em formulações antiplaca (ex.: enxaguatórios à base de óleos essenciais) consistem tipicamente em uma mistura de Timol, Mentol e Eucaliptol, com mecanismo de ação relacionado ao rompimento da parede celular bacteriana e propriedades anti-inflamatórias adicionais. Sua substantividade é classificada como baixa, em contraste com a alta substantividade da clorexidina."
  },
  {
    id: 77,
    module: 5,
    origin: "original-guia",
    stem: "O Triclosan associado ao copolímero PVM/MA apresenta qual substantividade aproximada, segundo o guia?",
    options: [
      "1 hora",
      "3-5 horas, com a substantividade aumentada pelo copolímero para cerca de 5 horas",
      "12 horas, equivalente à clorexidina",
      "24 horas",
      "Não possui qualquer substantividade mensurável"
    ],
    correct: 1,
    hint: "É uma classificação 'média' na tabela, e o copolímero tem a função específica de aumentar a retenção/substantividade.",
    comment: "O Triclosan, quando associado ao copolímero PVM/MA (que atua aumentando a retenção do agente nas superfícies orais), apresenta substantividade classificada como média, na ordem de 5 horas — superior à dos óleos essenciais e do CPC (baixa substantividade), mas inferior à da clorexidina (alta, ~12h). O copolímero é, portanto, peça-chave para viabilizar a permanência terapêutica do triclosan."
  },
  {
    id: 78,
    module: 5,
    origin: "original-guia",
    stem: "Qual a principal indicação dos 'Agentes Oxidantes' (ex.: peróxido de hidrogênio) no controle de biofilme, segundo o guia, e qual seu risco associado?",
    options: [
      "Indicados como bochecho diário de rotina para todos os pacientes; sem riscos associados",
      "Uso em Doenças Periodontais Necrosantes (DPNs); risco de 'língua pilosa'",
      "Indicados exclusivamente para branqueamento dental; risco de cárie",
      "Uso em prevenção de cárie em crianças; risco de fluorose",
      "Indicados para anestesia tópica; sem qualquer risco conhecido"
    ],
    correct: 1,
    hint: "É um dos Flashcards de Elite do guia (item 6) e também aparece na questão 10 do simulado original.",
    comment: "Os agentes oxidantes (liberação de H₂O₂) têm uso descrito especificamente em Doenças Periodontais Necrosantes (DPNs) — condições com necrose tecidual onde o efeito oxidante/debridante é útil. Seu uso prolongado, no entanto, está associado ao risco de 'língua pilosa' (hipertrofia das papilas filiformes, com aspecto escurecido/peludo) e ulcerações de mucosa, o que limita seu uso a curto prazo e a indicações específicas, não como bochecho de manutenção rotineira de longo prazo."
  },
  {
    id: 79,
    module: 5,
    origin: "original-guia",
    stem: "Quais sais metálicos são mencionados no guia com foco em controle de cálculo e voláteis de enxofre (halitose)?",
    options: [
      "Sais de Cálcio",
      "Sais de Zinco",
      "Sais de Potássio",
      "Sais de Magnésio",
      "Sais de Ferro"
    ],
    correct: 1,
    hint: "É o metal mencionado na linha 'Sais Metálicos (Zinco)' da tabela comparativa.",
    comment: "Os sais de Zinco são citados como agentes que inibem a formação de cálculo (tártaro) e reduzem compostos voláteis de enxofre (VSCs), relacionados à halitose. Sua substantividade é descrita como variável, e seu foco terapêutico é mais voltado ao controle de cálculo e mau hálito do que à ação antimicrobiana primária comparável à clorexidina."
  },
  {
    id: 80,
    module: 5,
    origin: "original-guia",
    stem: "Quais são os principais efeitos colaterais do uso de Clorexidina, segundo o guia?",
    options: [
      "Apenas aumento de cárie dental",
      "Manchamento dental, alteração de paladar e aumento de cálculo supragengival",
      "Perda total do paladar permanente e queda de dentes",
      "Hipertensão arterial sistêmica grave",
      "Nenhum efeito colateral relatado"
    ],
    correct: 1,
    hint: "São três efeitos listados explicitamente no 'Pilar de Posologia' do guia.",
    comment: "Os efeitos colaterais clássicos da clorexidina incluem manchamento dental/de restaurações (extrínseco, removível com profilaxia), alteração temporária do paladar (disgeusia) e aumento da formação de cálculo supragengival. Esses efeitos, embora geralmente reversíveis e não graves, costumam limitar o uso contínuo de longo prazo da clorexidina a situações específicas (curtos períodos pós-cirúrgicos, fases agudas), não como bochecho permanente de manutenção diária irrestrita."
  },
  {
    id: 81,
    module: 5,
    origin: "original-expandida",
    stem: "Em relação ao Cloreto de Cetilpiridínio (CPC), composto quaternário de amônio, qual afirmação está correta quanto à sua eficácia comparada à clorexidina?",
    options: [
      "O CPC é superior à clorexidina em todos os parâmetros, incluindo substantividade",
      "O CPC apresenta substantividade baixa (3-5h) e é, de forma geral, considerado menos eficaz que a clorexidina em uso de longo prazo, embora tenha menos efeitos colaterais como manchamento intenso",
      "CPC e clorexidina são quimicamente idênticos, apenas com nomes diferentes",
      "O CPC não possui qualquer ação antimicrobiana",
      "O CPC é contraindicado em qualquer formulação de enxaguatório bucal"
    ],
    correct: 1,
    hint: "Releia a linha 'CCP (Cetilpiridínio)' da tabela — substantividade baixa e comparação direta com CHX em longo prazo.",
    comment: "O Cloreto de Cetilpiridínio (CPC) é um composto quaternário de amônio com substantividade baixa (3-5h), e a tabela do guia o descreve como menos eficaz que a clorexidina em longo prazo. Por outro lado, costuma apresentar menor intensidade de manchamento dental comparado à CHX, sendo uma alternativa em formulações de venda livre (OTC) para uso continuado, embora com expectativa de efeito antiplaca mais modesto."
  },
  {
    id: 82,
    module: 5,
    origin: "original-expandida",
    stem: "O conceito de 'substantividade' de um agente antimicrobiano oral refere-se a:",
    options: [
      "À capacidade do agente de ser absorvido sistemicamente e atuar em órgãos distantes da boca",
      "À capacidade do agente de se ligar a superfícies orais (dente, mucosa) e ser liberado gradualmente ao longo do tempo, prolongando seu efeito antimicrobiano após uma única aplicação",
      "Ao tempo de validade do produto na embalagem",
      "À cor do agente em solução",
      "À capacidade do agente de substituir permanentemente a escovação"
    ],
    correct: 1,
    hint: "Pense na diferença entre um agente que 'age e desaparece rapidamente' (baixa substantividade) e um que 'permanece liberando efeito por horas' (alta substantividade).",
    comment: "Substantividade refere-se à propriedade de um agente antimicrobiano de se ligar a estruturas orais (esmalte, mucosa, película adquirida) e ser liberado lentamente ao longo do tempo, prolongando seu efeito antimicrobiano muito além do tempo de contato direto durante o bochecho. É por isso que a clorexidina (alta substantividade, ~12h) mantém efeito mesmo após o enxaguatório ser eliminado da cavidade oral, justificando a posologia de 2x ao dia (cobrindo as 24h com duas aplicações de 12h cada)."
  },
  {
    id: 83,
    module: 5,
    origin: "original-expandida",
    stem: "Considerando a posologia 'Opção B' mencionada no guia (10ml a 0,2% por 1 minuto), em comparação à 'Opção A' (15ml a 0,12%), qual a relação entre concentração e volume nessas duas formulações?",
    options: [
      "Ambas as opções fornecem exatamente a mesma quantidade total (massa) de princípio ativo por aplicação, apenas variando concentração e volume de forma proporcionalmente inversa",
      "A Opção B fornece sempre o dobro da quantidade de princípio ativo da Opção A",
      "A Opção A fornece sempre o dobro da quantidade de princípio ativo da Opção B",
      "Concentração e volume não têm qualquer relação matemática entre si",
      "Apenas a Opção A contém clorexidina; a Opção B contém outro princípio ativo"
    ],
    correct: 0,
    hint: "Calcule a 'massa' aproximada de princípio ativo: Opção A = 15ml × 0,12% = 18 unidades relativas. Opção B = 10ml × 0,2% = 20 unidades relativas. Compare.",
    comment: "Calculando a quantidade relativa de princípio ativo (volume × concentração): Opção A = 15ml × 0,0012 = 0,018g (18mg); Opção B = 10ml × 0,002 = 0,020g (20mg). Os valores são próximos, mas não idênticos (18mg vs 20mg) — a Opção B fornece uma quantidade ligeiramente maior de princípio ativo em menor volume (maior concentração, menor volume). Ambas são formulações de clorexidina amplamente descritas na literatura como protocolos alternativos válidos, com a Opção A (15ml/0,12%) sendo frequentemente referida como 'padrão internacional'. NOTA: a alternativa correta exige cálculo numérico cuidadoso — uma armadilha comum é assumir 'dobro' sem calcular."
  },
  {
    id: 84,
    module: 5,
    origin: "original-expandida",
    stem: "Por que a clorexidina é geralmente recomendada para uso de curta duração (ex.: 2 semanas pós-cirurgia), e não como bochecho permanente de uso diário contínuo?",
    options: [
      "Porque ela perde completamente sua eficácia antimicrobiana após 14 dias de uso",
      "Devido ao acúmulo de efeitos colaterais com o uso prolongado (manchamento progressivo, alteração de paladar, aumento de cálculo), o que leva ao balanço risco-benefício a favor de uso limitado no tempo, em situações específicas (pós-operatório, períodos de impossibilidade de higiene mecânica)",
      "Porque é proibida por lei para uso superior a 14 dias em qualquer país",
      "Porque causa dependência química",
      "Porque interage quimicamente com o esmalte, dissolvendo-o em poucos dias"
    ],
    correct: 1,
    hint: "Pense em 'risco-benefício acumulado' — os efeitos colaterais listados (manchamento, paladar, cálculo) tendem a piorar com o tempo de uso.",
    comment: "A recomendação de uso por tempo limitado (frequentemente citada como 2 semanas em contextos pós-cirúrgicos) decorre do balanço risco-benefício: os efeitos colaterais da clorexidina (manchamento dental progressivo, alteração de paladar, aumento de cálculo supragengival) tendem a se acentuar com o uso contínuo prolongado, sem necessariamente trazer benefício adicional proporcional em pacientes que já retomaram a higiene mecânica normal. Por isso, é tipicamente reservada para períodos em que a higiene mecânica está temporariamente comprometida (pós-cirúrgico, fixação maxilomandibular, pacientes com limitações motoras temporárias) ou em protocolos terapêuticos específicos de curto prazo."
  },
  {
    id: 85,
    module: 5,
    origin: "original-expandida",
    stem: "Assinale a alternativa que contém uma afirmação FALSA sobre o controle químico de biofilme:",
    options: [
      "O controle químico pode atuar como adjuvante ao controle mecânico, especialmente em áreas de difícil acesso mecânico",
      "Nenhum agente químico, isoladamente, substitui completamente a desorganização mecânica do biofilme proporcionada pela escovação/fio dental/raspagem",
      "A matriz extracelular do biofilme pode reduzir a penetração de agentes químicos, limitando sua eficácia isolada",
      "O uso de agentes químicos elimina a necessidade de qualquer controle mecânico em pacientes saudáveis, sendo intercambiáveis sem perda de eficácia",
      "Diferentes agentes químicos têm diferentes mecanismos de ação e substantividades, influenciando sua indicação clínica"
    ],
    correct: 3,
    hint: "Procure a alternativa que contraria o princípio de que o controle mecânico é o 'padrão-ouro', com o químico em papel ADJUVANTE.",
    comment: "A alternativa D é falsa: o controle químico é, por definição, ADJUVANTE ao controle mecânico — não substitui a necessidade de escovação, uso de fio dental/dispositivos interdentais e, quando indicado, raspagem profissional. A matriz extracelular do biofilme reduz a penetração de antimicrobianos, e a ruptura física do biofilme (mecânica) continua sendo necessária para expor as bactérias e permitir ação efetiva de qualquer agente, químico ou não. As demais alternativas (A, B, C, E) são afirmações corretas e consistentes com o conteúdo do guia."
  },
  {
    id: 86,
    module: 5,
    origin: "original-expandida",
    stem: "Em relação ao mecanismo de ação dos 'Óleos Essenciais' (Timol, Mentol, Eucaliptol), além do rompimento da parede celular, o guia destaca também:",
    options: [
      "Ação exclusivamente anestésica local, sem qualquer efeito antimicrobiano",
      "Propriedade anti-inflamatória adicional",
      "Capacidade de remineralização do esmalte equivalente ao flúor",
      "Bloqueio irreversível da síntese de DNA bacteriano",
      "Nenhuma propriedade além do sabor/aroma"
    ],
    correct: 1,
    hint: "Releia a linha 'Óleos Essenciais' da tabela: 'Rompe parede celular; anti-inflamatório'.",
    comment: "Além do mecanismo antimicrobiano (rompimento de parede celular), os óleos essenciais (Timol, Mentol, Eucaliptol) são descritos no guia como tendo propriedade anti-inflamatória adicional — o que pode contribuir para a redução de sinais clínicos de gengivite (como sangramento e edema) por uma via complementar à puramente antimicrobiana, mesmo com substantividade baixa."
  },
  {
    id: 87,
    module: 5,
    origin: "original-expandida",
    stem: "Sobre o uso de antibióticos sistêmicos como adjuvantes no tratamento periodontal, qual afirmação é mais tecnicamente equilibrada?",
    options: [
      "Devem ser prescritos de rotina para todo paciente com qualquer grau de gengivite",
      "Não possuem qualquer indicação em periodontia, sob nenhuma circunstância",
      "Podem ser considerados como adjuvantes em casos selecionados (ex.: certas periodontites de progressão rápida/Grau C, periodontites necrosantes com envolvimento sistêmico), sempre como complemento — nunca substituto — à terapia mecânica, e com atenção ao risco de resistência bacteriana e efeitos colaterais",
      "Substituem completamente a raspagem e o alisamento radicular em todos os Estágios",
      "Devem ser usados apenas topicamente, nunca sistemicamente, em qualquer situação"
    ],
    correct: 2,
    hint: "Conecte com a questão 9 do simulado original do guia, sobre por que antibióticos sistêmicos não são recomendados para controle ROTINEIRO.",
    comment: "Antibióticos sistêmicos não são recomendados para controle rotineiro de biofilme (questão 9 do guia original), devido ao risco de resistência bacteriana e efeitos colaterais sistêmicos, sendo o biofilme primariamente removido mecanicamente. Entretanto, em casos clínicos selecionados — como certas periodontites de progressão rápida (historicamente 'agressivas', hoje Grau C) ou periodontites necrosantes com comprometimento sistêmico — a literatura admite seu uso como adjuvante à terapia mecânica, nunca como substituto, e sempre considerando criteriosamente riscos (resistência, efeitos colaterais, alergias) versus benefícios. Esta é uma área onde diretrizes podem variar e estão sujeitas a atualização — recomenda-se consulta a protocolos atualizados."
  },
  {
    id: 88,
    module: 5,
    origin: "original-expandida",
    stem: "Qual a relação entre a translocação bacteriana (dorso da língua) e a escolha de formulações de clorexidina (ex.: spray vs. bochecho)?",
    options: [
      "Não há qualquer diferença prática entre as formas de apresentação da clorexidina quanto ao alcance de superfícies",
      "Formulações em bochecho (enxaguatório) tendem a proporcionar maior contato com superfícies extensas, incluindo o dorso da língua, sendo potencialmente mais adequadas quando o objetivo inclui reduzir reservatórios bacterianos extradentários, em comparação a aplicações localizadas",
      "Apenas a forma em gel de clorexidina alcança o dorso da língua",
      "A clorexidina nunca deve ser usada na língua, sob qualquer circunstância",
      "O spray de clorexidina é sempre superior ao bochecho para qualquer finalidade"
    ],
    correct: 1,
    hint: "Pense em qual forma de apresentação tem maior 'cobertura de superfície' na cavidade oral como um todo.",
    comment: "Formulações em bochecho (enxaguatório), pela ação de agitação na cavidade oral, tendem a proporcionar contato mais abrangente com múltiplas superfícies — incluindo dorso da língua, mucosas e áreas interdentais — em comparação a aplicações tópicas localizadas (ex.: gel aplicado apenas em bolsas específicas). Isso é relevante quando o objetivo terapêutico inclui reduzir reservatórios bacterianos extradentários (translocação), reforçando a lógica de uso de bochechos com clorexidina como adjuvante de amplo espectro de superfície, em complemento ao controle mecânico dentário específico."
  },
  {
    id: 89,
    module: 5,
    origin: "original-expandida",
    stem: "Em relação ao manchamento dental causado pela clorexidina, qual a natureza desse efeito e sua relevância clínica?",
    options: [
      "É um manchamento intrínseco e permanente, incorporado à estrutura do esmalte, sem possibilidade de remoção",
      "É um manchamento extrínseco (superficial), geralmente removível por profilaxia profissional (polimento), embora possa ser esteticamente indesejável durante o período de uso",
      "Causa destruição irreversível do esmalte dentário",
      "Não afeta a estética, apenas a função mastigatória",
      "É exclusivo de pacientes com prótese total"
    ],
    correct: 1,
    hint: "Pense na diferença entre manchamento 'extrínseco' (na superfície, removível) e 'intrínseco' (dentro da estrutura, permanente).",
    comment: "O manchamento por clorexidina é classicamente descrito como extrínseco — depósito superficial (relacionado à precipitação de cromógenos dietéticos e da própria interação química do agente com proteínas salivares/dentárias na superfície), geralmente removível por profilaxia profissional (polimento com pasta/jato de bicarbonato). Embora reversível, é um fator relevante na decisão de uso prolongado, especialmente em pacientes com preocupações estéticas, sendo um dos efeitos colaterais mais citados que limitam o uso contínuo de longo prazo."
  },
  {
    id: 90,
    module: 5,
    origin: "original-expandida",
    stem: "Considerando a tabela comparativa de agentes químicos do guia, ordene os seguintes agentes do MAIOR para o MENOR tempo de substantividade: Clorexidina, Triclosan (+PVM/MA), CPC.",
    options: [
      "CPC > Triclosan > Clorexidina",
      "Clorexidina > Triclosan > CPC",
      "Triclosan > Clorexidina > CPC",
      "Clorexidina > CPC > Triclosan",
      "Todos têm substantividade idêntica"
    ],
    correct: 1,
    hint: "Valores aproximados da tabela: Clorexidina ~12h; Triclosan+PVM/MA ~5h; CPC ~3-5h.",
    comment: "Pela tabela do guia: Clorexidina (~12h, alta) > Triclosan+PVM/MA (~5h, média) > CPC (~3-5h, baixa). A ordenação reflete diretamente os valores de substantividade apresentados, sendo um exercício de comparação direta entre as linhas da tabela — útil para questões que pedem ordenação ou comparação entre múltiplos agentes simultaneamente, e não apenas um agente isolado."
  },
  {
    id: 91,
    module: 5,
    origin: "original-expandida",
    stem: "Um paciente relata 'gosto metálico/alterado' após início do uso de um enxaguatório bucal. Qual agente, entre os discutidos no guia, está mais classicamente associado a esse efeito colateral?",
    options: [
      "Sais de Zinco",
      "Clorexidina",
      "Agentes Oxidantes",
      "Flúor isolado",
      "Bicarbonato de sódio"
    ],
    correct: 1,
    hint: "É um dos efeitos colaterais listados explicitamente junto ao manchamento e ao aumento de cálculo.",
    comment: "A alteração de paladar (disgeusia, frequentemente descrita pelos pacientes como 'gosto metálico' ou alteração na percepção de sabores, especialmente salgado/amargo) é um efeito colateral classicamente associado ao uso de clorexidina, listado no guia junto ao manchamento dental e ao aumento de cálculo supragengival como os três principais efeitos colaterais dessa substância."
  },
  {
    id: 92,
    module: 5,
    origin: "original-expandida",
    stem: "Do ponto de vista de custo-benefício para uso contínuo de longo prazo (manutenção diária, sem indicação de curto prazo específica), qual classe de agente, entre Clorexidina e Óleos Essenciais/CPC, tende a ser mais frequentemente considerada para uso prolongado em populações gerais, e por quê?",
    options: [
      "Clorexidina, por ter a maior substantividade absoluta, sem qualquer ressalva",
      "Óleos Essenciais/CPC, por apresentarem perfil de efeitos colaterais geralmente mais favorável para uso contínuo (menor manchamento/alteração de paladar), apesar de menor substantividade/eficácia individual comparada à clorexidina — uma decisão de trade-off entre eficácia máxima de curto prazo vs. tolerabilidade de longo prazo",
      "Nenhum dos dois deve ser usado por mais de 24 horas em qualquer situação",
      "Apenas agentes oxidantes são indicados para uso diário contínuo",
      "A escolha é sempre aleatória, sem qualquer racional clínico"
    ],
    correct: 1,
    hint: "Pense em 'eficácia máxima de curto prazo' (CHX) vs. 'tolerabilidade para uso diário crônico' (óleos essenciais/CPC) — qual trade-off favorece o uso PROLONGADO?",
    comment: "Embora a clorexidina tenha a maior substantividade e seja considerada padrão-ouro em eficácia, seus efeitos colaterais (manchamento, disgeusia, aumento de cálculo) tendem a se acumular com o uso contínuo, tornando-a menos indicada para manutenção diária irrestrita de longo prazo na maioria dos pacientes. Óleos essenciais e CPC, com menor substantividade/eficácia individual, mas perfil de efeitos colaterais geralmente mais tolerável para uso prolongado, são mais frequentemente considerados em formulações de manutenção diária (enxaguatórios de venda livre). Esta é uma análise de trade-off (eficácia de pico vs. tolerabilidade crônica), não uma regra fixa — a escolha individual deve considerar o quadro clínico específico, e protocolos institucionais podem variar."
  },

  // ===================== MÓDULO 6: CASOS CLÍNICOS INTEGRADOS — Q93-100 =====================
  {
    id: 93,
    module: 6,
    origin: "original-expandida",
    stem: "Paciente, 55 anos, não fumante, HbA1c 6,0%. Exame: NIC de 6mm no sítio de maior perda, perda óssea radiográfica em terço médio, lesão de furca Grau III em primeiro molar inferior, 2 dentes perdidos por periodontite. Evidência indireta de progressão (%PO/idade) = 0,7. Qual o diagnóstico completo (Estágio/Grau)?",
    options: [
      "Estágio II, Grau A",
      "Estágio III, Grau B",
      "Estágio IV, Grau C",
      "Estágio III, Grau C",
      "Estágio I, Grau B"
    ],
    correct: 1,
    hint: "Estágio: NIC≥5mm + furca GIII → mínimo III; 2 dentes perdidos (≤4) não atinge critério de IV. Grau: 0,7 está em qual faixa, e há modificadores presentes?",
    comment: "Estágio: NIC de 6mm (≥5mm) já direciona para III/IV; a furca Grau III é um critério de complexidade de Estágio III. A perda de 2 dentes (≤4) NÃO atinge o critério de Estágio IV (que exigiria ≥5 dentes), e não há menção a colapso oclusal ou <20 dentes remanescentes. Logo, Estágio III. Grau: a evidência indireta (0,7) está na faixa de Grau B (0,25-1,0). Não há modificadores presentes (não fumante, HbA1c 6,0% — abaixo de 7,0%, compatível com Grau A/B para diabetes), portanto nenhum fator eleva para Grau C. Diagnóstico: Periodontite Estágio III, Grau B."
  },
  {
    id: 94,
    module: 6,
    origin: "original-expandida",
    stem: "Durante a sondagem de um paciente, você aplica força de aproximadamente 0,6N (acima do recomendado) em um sítio com gengiva clinicamente inflamada. O resultado provável da PS registrada, em comparação ao valor real (com força de 0,25-0,30N), seria:",
    options: [
      "Subestimado, pois força excessiva sempre reduz a profundidade aparente",
      "Superestimado, devido à maior probabilidade de penetração da sonda através do epitélio juncional inflamado/friável",
      "Idêntico, pois a força não influencia a leitura em tecidos inflamados",
      "Impossível prever, pois força excessiva torna a sonda inutilizável permanentemente",
      "Subestimado, pois o paciente reage retraindo o tecido"
    ],
    correct: 1,
    hint: "Conecte com a questão 71 (Módulo 4) sobre os riscos de força excessiva.",
    comment: "Conforme discutido no Módulo 4, força de sondagem excessiva (0,6N, bem acima de 0,25-0,30N) aumenta a probabilidade de penetração da ponta da sonda através do epitélio juncional — especialmente friável em tecidos inflamados — resultando em PS superestimada em relação à posição real do epitélio juncional. Isso pode levar a um estadiamento equivocado (NIC aparentemente maior do que o real), reforçando a importância da padronização da força de sondagem para reprodutibilidade do exame."
  },
  {
    id: 95,
    module: 6,
    origin: "original-expandida",
    stem: "Paciente com periodontite Estágio III, Grau C, relata histórico de bochecho diário com clorexidina 0,12% (15ml, 2x/dia) por 8 meses contínuos, sem orientação de reavaliação. Ao exame, observa-se manchamento dental generalizado e aumento de cálculo supragengival. Qual a conduta mais apropriada do ponto de vista farmacológico?",
    options: [
      "Aumentar a concentração para 0,2% e manter uso contínuo por mais 8 meses, sem alterações",
      "Reavaliar a indicação de uso contínuo da clorexidina, considerando que os efeitos colaterais observados (manchamento, cálculo) são esperados com uso prolongado e que, uma vez controlada a fase ativa da doença, o controle mecânico (associado a profilaxia para remoção do manchamento/cálculo) deve ser a base da manutenção, reservando-se a clorexidina para situações específicas",
      "Suspender todo e qualquer tipo de controle de biofilme, mecânico ou químico",
      "Substituir a clorexidina por antibiótico sistêmico de uso contínuo diário",
      "Não há problema algum; o paciente deve continuar exatamente como está, indefinidamente"
    ],
    correct: 1,
    hint: "Conecte com a discussão sobre uso de curto prazo vs. longo prazo da clorexidina (Módulo 5) — o que fazer quando os efeitos colaterais esperados já se manifestaram?",
    comment: "Este caso ilustra exatamente o racional discutido no Módulo 5: o uso contínuo prolongado de clorexidina (8 meses) levou aos efeitos colaterais esperados (manchamento, aumento de cálculo). A conduta apropriada é reavaliar a indicação — a clorexidina é adjuvante, geralmente recomendada para períodos limitados; uma vez que a fase ativa do tratamento periodontal tenha sido conduzida (raspagem, controle de fatores de risco), o controle mecânico (escovação, fio dental, manutenção profissional periódica) deve ser reforçado como base da manutenção de longo prazo, com profilaxia para remover o manchamento/cálculo acumulado, reservando-se a clorexidina para novos episódios específicos (ex.: pós-cirúrgico futuro), não como bochecho permanente indefinido."
  },
  {
    id: 96,
    module: 6,
    origin: "original-expandida",
    stem: "Paciente jovem (22 anos), sem fatores de risco sistêmicos aparentes, apresenta perda óssea localizada e rápida em primeiros molares, com %PO/idade calculado em 1,4. Exame microbiológico hipotético (não rotineiro) revela alta proporção de Aggregatibacter actinomycetemcomitans. Considerando os Módulos 2 e 3, qual classificação de Grau é mais consistente com este quadro?",
    options: [
      "Grau A, pois o paciente é jovem e sem comorbidades sistêmicas",
      "Grau B, pela média entre idade e achados microbiológicos",
      "Grau C, pela evidência indireta de progressão (%PO/idade > 1,0), consistente com o perfil de progressão rápida classicamente associado a Aa em pacientes jovens",
      "Não classificável, pois Aa não é um Complexo de Socransky reconhecido",
      "Grau A, pois Aa é um microrganismo de baixa virulência"
    ],
    correct: 2,
    hint: "1,4 > 1,0 → qual Grau? E essa classificação é consistente com o que foi discutido sobre Aa no Módulo 3?",
    comment: "A evidência indireta de progressão (%PO/idade = 1,4) está acima de 1,0, classificando-se como Grau C, independentemente da idade jovem do paciente (a idade já está incorporada ao cálculo da razão, não sendo um fator 'protetor' adicional). Esse achado é consistente com o perfil discutido no Módulo 3: Aggregatibacter actinomycetemcomitans está classicamente associada a periodontites de início precoce e progressão rápida em pacientes jovens — o que corresponderia, na nomenclatura anterior a 2018, a 'periodontite agressiva localizada', e hoje é descrito como Periodontite Estágio (conforme NIC/perda óssea/dentes perdidos), Grau C. A alternativa A está incorreta porque idade jovem isolada não define Grau A; o que importa é a velocidade de progressão, que neste caso é alta."
  },
  {
    id: 97,
    module: 6,
    origin: "original-expandida",
    stem: "Durante a raspagem subgengival com curetas Gracey em um molar inferior, você precisa instrumentar a face mesial e a face distal da raiz. Qual a sequência de curetas Gracey mais indicada para essas duas superfícies, respectivamente?",
    options: [
      "5/6 (mesial) e 7/8 (distal)",
      "11/12 (mesial) e 13/14 (distal)",
      "13/14 (mesial) e 11/12 (distal)",
      "7/8 (mesial) e 7/8 (distal), pois é universal para ambas",
      "Apenas a Sonda de Nabers é usada para essas superfícies"
    ],
    correct: 1,
    hint: "Releia o 'Top 10 Fatos Inegociáveis' nº4: '11/12 (Mesial) e 13/14 (Distal)'.",
    comment: "Para a face mesial de dentes posteriores, a cureta Gracey indicada é a 11/12; para a face distal, a 13/14. Essa associação direta (11/12=Mesial, 13/14=Distal) é um dos pontos de memorização mais diretos do guia e frequentemente testado em questões de associação simples, sendo importante não inverter a ordem (erro comum)."
  },
  {
    id: 98,
    module: 6,
    origin: "original-expandida",
    stem: "Paciente apresenta, em um mesmo dente, os seguintes achados: margem gengival 1mm apical à JCE (recessão leve), profundidade de sondagem de 5mm na face mesial, mobilidade Grau 1, e ausência de lesão de furca (dente unirradicular). Calcule o NIC nesse sítio e indique se este achado isolado, por si só, já seria suficiente para Estágio III (assumindo demais critérios em faixa de Estágio I/II).",
    options: [
      "NIC = 4mm; não seria suficiente isoladamente para Estágio III (NIC de 6mm está na faixa de III/IV, mas aqui o NIC calculado é 6mm — revisar)",
      "NIC = 6mm (5mm + 1mm de recessão); como NIC ≥5mm é compatível com Estágio III/IV, este achado isolado já direciona para, no mínimo, Estágio III, mesmo sem furca",
      "NIC = 5mm (ignorando a recessão); compatível apenas com Estágio II",
      "NIC = 4mm (5mm - 1mm); compatível com Estágio I",
      "Não é possível calcular o NIC sem dados de mobilidade"
    ],
    correct: 1,
    hint: "Margem APICAL à JCE = recessão = SOMAR à PS para obter o NIC (ver questão 65, Módulo 4). Depois, compare o NIC com os limiares de NIC da Tabela 1.",
    comment: "Cálculo do NIC: como a margem gengival está apical à JCE (recessão de 1mm), o NIC = PS + recessão = 5mm + 1mm = 6mm. Comparando com a Tabela 1: NIC ≥5mm é compatível com Estágio III ou IV. Portanto, mesmo sem lesão de furca e sem outros fatores de complexidade, este único sítio com NIC=6mm já seria suficiente para classificar o caso, no mínimo, como Estágio III (o pior sítio determina o estágio mínimo, podendo ser elevado para IV se houver outros critérios como perda dentária ≥5 ou colapso oclusal). Mobilidade Grau 1, isoladamente, não é um critério tabelado de Estágio neste guia, mas reforça o quadro de comprometimento periodontal."
  },
  {
    id: 99,
    module: 6,
    origin: "original-expandida",
    stem: "Um item de prova afirma: 'A presença isolada de Tannerella forsythia em exame microbiológico, em qualquer concentração, é suficiente para o diagnóstico definitivo de Periodontite Estágio III, independentemente dos achados clínicos de sondagem.' Avalie esta afirmação à luz dos Módulos 2 e 3.",
    options: [
      "Verdadeira, pois T. forsythia é sempre diagnóstica de Estágio III",
      "Falsa: o diagnóstico de Estágio (I-IV) é definido por critérios CLÍNICOS/RADIOGRÁFICOS (NIC, perda óssea, perda dentária, complexidade — Tabela 1), não por achados microbiológicos isolados; a presença de uma espécie do Complexo Vermelho tem associação com doença, mas não substitui nem determina automaticamente o estadiamento clínico",
      "Verdadeira, mas apenas se o paciente for fumante",
      "Falsa, pois T. forsythia nunca está presente em casos de Estágio III",
      "Verdadeira, pois todo achado microbiológico tem prioridade sobre achados clínicos na classificação de 2018"
    ],
    correct: 1,
    hint: "Pense em qual TABELA (1 ou 2) — e quais TIPOS de critério (clínico/radiográfico vs. microbiológico) — define o Estágio, segundo o guia.",
    comment: "Esta afirmação é FALSA por mistura indevida de critérios de diferentes naturezas: a Tabela 1 (Estágio) é definida por parâmetros clínicos e radiográficos (NIC, perda óssea, perda dentária, fatores de complexidade como furca e defeitos verticais) — não por achados microbiológicos. A presença de T. forsythia (membro do Complexo Vermelho) tem associação estatística com doença periodontal mais avançada, mas não é, por si só, um critério diagnóstico de estadiamento na classificação de 2018, nem 'substitui' a necessidade de avaliação clínica direta (sondagem, radiografias). Esse tipo de questão testa a capacidade de identificar quando uma afirmação combina dois conceitos verdadeiros isoladamente (Tabela 1 existe; T. forsythia está associada a doença) de forma logicamente inválida (uma coisa não determina automaticamente a outra)."
  },
  {
    id: 100,
    module: 6,
    origin: "original-expandida",
    stem: "Considerando todo o conteúdo do guia, qual das afirmações abaixo melhor sintetiza a relação entre os Módulos 1 (Etiologia/Löe), 2 (Classificação 2018) e 5 (Controle Químico)?",
    options: [
      "Os três módulos são independentes e não possuem qualquer conexão lógica entre si",
      "O Módulo 1 estabelece a base causal (biofilme → inflamação, com reversibilidade na gengivite); o Módulo 2 fornece a linguagem padronizada para descrever a gravidade e o risco de progressão quando essa inflamação evolui para periodontite (com perda de inserção irreversível); e o Módulo 5 descreve ferramentas adjuvantes (químicas) que, em conjunto com o controle mecânico (decorrente diretamente do princípio etiológico do Módulo 1), auxiliam no manejo terapêutico, sem substituir a remoção mecânica do agente causal identificado no Módulo 1",
      "O Módulo 5 invalida completamente os achados do Módulo 1, pois agentes químicos eliminam totalmente a necessidade de considerar o biofilme como causa",
      "O Módulo 2 substitui o Módulo 1, tornando a etiologia microbiológica irrelevante após 2018",
      "Apenas o Módulo 2 tem aplicação clínica; os Módulos 1 e 5 são puramente históricos/teóricos"
    ],
    correct: 1,
    hint: "Pense em uma narrativa causal: 'por que a doença ocorre' (M1) → 'como descrevemos sua gravidade/risco quando estabelecida' (M2) → 'com o que tratamos, além do básico mecânico' (M5).",
    comment: "Esta questão de síntese integra os três módulos em uma narrativa coerente: o Módulo 1 (Löe, 1965) estabelece a relação causal fundamental entre biofilme e inflamação gengival, com o conceito-chave de reversibilidade na ausência de perda de inserção. O Módulo 2 (Classificação 2018) fornece a linguagem padronizada (Estágio/Grau) para descrever casos em que essa inflamação evoluiu para periodontite, com perda de inserção que não é espontaneamente reversível. O Módulo 5 (Controle Químico) descreve adjuvantes farmacológicos que, fundamentados no princípio etiológico do Módulo 1 (biofilme como agente causal), auxiliam no manejo — mas sempre como complemento ao controle mecânico, nunca como substituto, preservando a lógica causal estabelecida desde o início. Essa visão integrada é o tipo de raciocínio valorizado em questões discursivas ou de nível mais avançado, que exigem conectar diferentes seções de um conteúdo, e não apenas memorização pontual."
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { QUESTIONS, MODULES };
}
