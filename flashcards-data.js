// Flashcards baseados no conteúdo real dos PDFs de Anatomia
const flashcardsData = [
    // ============================================
    // SISTEMA ESQUELÉTICO - PDF 1 (37 slides)
    // ============================================
    
    // Conceitos Básicos do Tecido Ósseo
    {
        question: "Os ossos são vivos ou mortos?",
        answer: "Os ossos são VIVOS! Eles são dinâmicos, respondem a estímulos, se regeneram e possuem células ativas (osteoblastos, osteócitos, osteoclastos).",
        topic: "Sistema Esquelético",
        difficulty: 1
    },
    {
        question: "Quais são as 3 características principais do tecido ósseo?",
        answer: "1) É um tecido conjuntivo\n2) Possui matriz mineralizada que confere rigidez\n3) O mineral principal é o fosfato de cálcio",
        topic: "Sistema Esquelético",
        difficulty: 1
    },
    {
        question: "Qual a diferença entre tecido ósseo compacto e esponjoso?",
        answer: "COMPACTO: substância mais sólida e rígida, fica na camada periférica/superficial\nESPONJOSO: substância trabecular, fica internamente onde está a medula óssea ativa",
        topic: "Sistema Esquelético",
        difficulty: 2
    },
    {
        question: "O que é a cavidade medular central e onde ela se localiza?",
        answer: "É o espaço nos ossos longos onde fica a medula óssea inativa, localizada entre as trabéculas ósseas no interior do osso.",
        topic: "Sistema Esquelético",
        difficulty: 2
    },
    
    // Periósteo
    {
        question: "O que é o periósteo e quais são suas 4 características principais?",
        answer: "Periósteo é a camada que cobre a parte externa do osso (exceto superfícies articulares):\n1) Contém nervos (dor)\n2) Contém vasos sanguíneos (nutrição)\n3) Possui osteoblastos na camada interna\n4) Responsável pela manutenção em adultos e crescimento em crianças",
        topic: "Sistema Esquelético",
        difficulty: 2
    },
    
    // Classificação dos Ossos
    {
        question: "Quais são os 6 tipos de classificação dos ossos?",
        answer: "1) Longo\n2) Curto\n3) Laminar ou Plano\n4) Irregular\n5) Pneumático\n6) Sesamóide",
        topic: "Sistema Esquelético",
        difficulty: 1
    },
    {
        question: "Quais são as 4 partes de um osso longo?",
        answer: "1) EPÍFISE: extremidades proximal e distal\n2) DIÁFISE: região entre as epífises\n3) METÁFISE: linha epifisial (crescimento em crianças)\n4) PERIÓSTEO: camada externa de tecido conjuntivo",
        topic: "Sistema Esquelético",
        difficulty: 2
    },
    
    // Nutrição e Vascularização
    {
        question: "Como os ossos recebem nutrientes e oxigênio?",
        answer: "Através dos capilares sanguíneos que estão dentro dos canalículos ósseos. O sistema de canais de Havers e Volkmann permite a circulação sanguínea pelo osso.",
        topic: "Sistema Esquelético",
        difficulty: 2
    },
    {
        question: "O que estimula os osteoblastos e mantém os ossos saudáveis?",
        answer: "A TRAÇÃO MUSCULAR! O exercício e a contração muscular estimulam os osteoblastos a produzir os componentes da matriz extracelular, mantendo os ossos fortes.",
        topic: "Sistema Esquelético",
        difficulty: 2
    },
    
    // Células Ósseas
    {
        question: "Quais são as 3 principais células ósseas e suas funções?",
        answer: "1) OSTEOBLASTOS: na superfície, fazem síntese orgânica da matriz (ex: colágeno)\n2) OSTEÓCITOS: interior da matriz, são osteoblastos amadurecidos\n3) OSTEOCLASTOS: células gigantes multinucleadas, fazem remodelação/reabsorção óssea",
        topic: "Sistema Esquelético",
        difficulty: 2
    },
    {
        question: "Qual é a composição da matriz óssea?",
        answer: "ORGÂNICA: colágeno (dá resistência)\nINORGÂNICA: cálcio e fósforo (dá rigidez)\nA medula óssea é responsável por produzir as células sanguíneas",
        topic: "Sistema Esquelético",
        difficulty: 2
    },
    
    // Divisão do Esqueleto
    {
        question: "Quantos ossos tem o corpo humano adulto e como se dividem?",
        answer: "Total de 206 ossos divididos em:\n- ESQUELETO AXIAL: 80 ossos (eixo central)\n- ESQUELETO APENDICULAR: 126 ossos (membros)",
        topic: "Sistema Esquelético",
        difficulty: 1
    },
    {
        question: "O que compõe o esqueleto apendicular (126 ossos)?",
        answer: "- Membros superiores\n- Cintura escapular/Cíngulo MS\n- Membros inferiores\n- Cintura pélvica/Cíngulo MI",
        topic: "Sistema Esquelético",
        difficulty: 2
    },
    {
        question: "O que compõe o esqueleto axial (80 ossos)?",
        answer: "- Crânio\n- Osso Hióide\n- Vértebras\n- Costelas\n- Esterno",
        topic: "Sistema Esquelético",
        difficulty: 2
    },
    
    // Membros Superiores
    {
        question: "Quais são os ossos do membro superior e cintura escapular?",
        answer: "CINTURA: Clavícula, Escápula\nBRAÇO: Úmero\nANTEBRAÇO: Rádio, Ulna\nMÃO: Carpo (8), Metacarpo (5), Falanges (14)",
        topic: "Sistema Esquelético",
        difficulty: 2
    },
    {
        question: "Quais são os 8 ossos do carpo (punho)?",
        answer: "Proximal: Escafoide, Semilunar, Piramidal, Pisiforme\nDistal: Trapézio, Trapezoide, Capitato, Hamato",
        topic: "Sistema Esquelético",
        difficulty: 3
    },
    
    // Membros Inferiores
    {
        question: "Quais são os ossos do membro inferior e cintura pélvica?",
        answer: "PELVE: Íleo, Púbis, Ísquio\nCOXA: Fêmur\nJOELHO: Patela\nPERNA: Tíbia, Fíbula\nPÉ: Tarsais (7), Metatarsais (5), Falanges (14)",
        topic: "Sistema Esquelético",
        difficulty: 2
    },
    {
        question: "Quais são os 7 ossos tarsais do pé?",
        answer: "Calcâneo, Tálus, Navicular, Cuboide, e 3 Cuneiformes (medial, intermédio, lateral)",
        topic: "Sistema Esquelético",
        difficulty: 3
    },
    
    // Caixa Torácica
    {
        question: "Como se classificam as costelas na caixa torácica?",
        answer: "- Pares 1-7: Costelas VERDADEIRAS (ligam diretamente ao esterno)\n- Pares 8-12: Costelas FALSAS (2 últimos pares são flutuantes)\nEsterno: Manúbrio, Corpo, Processo Xifoide",
        topic: "Sistema Esquelético",
        difficulty: 2
    },
    
    // Coluna Vertebral
    {
        question: "Quantas vértebras tem cada região da coluna vertebral?",
        answer: "CERVICAL: C1-C7 (7 vértebras)\nTORÁCICA: T1-T12 (12 vértebras)\nLOMBAR: L1-L5 (5 vértebras)\nSACRO: 1 (fusionado)\nCÓCCIX: 1 (fusionado)",
        topic: "Sistema Esquelético",
        difficulty: 2
    },
    {
        question: "O que são Atlas e Axis e qual sua função?",
        answer: "ATLAS (C1): primeira vértebra cervical, sustenta o crânio (como Atlas sustentava o mundo)\nAXIS (C2): segunda vértebra, possui processo odontóide (dente) que forma pivô\nJuntas formam articulação trocoide/pivô atlantoaxial (permite rotação da cabeça)",
        topic: "Sistema Esquelético",
        difficulty: 3
    },
    {
        question: "Por que a vértebra Axis tem esse nome e características?",
        answer: "AXIS significa 'eixo' (latim) ou 'Axon' (grego). Hipócrates a chamou de 'vértebra de odonta' e Vesalius de 'processo odontóide' por ter uma projeção em forma de dente que serve como pivô para rotação.",
        topic: "Sistema Esquelético",
        difficulty: 3
    },
    
    // Medula Óssea
    {
        question: "O que é medula óssea e onde se localiza?",
        answer: "É uma substância de consistência líquido-gelatinosa (tutano) presente no interior do canal medular de ossos longos e nas cavidades dos ossos esponjosos. Produz as células sanguíneas.",
        topic: "Sistema Esquelético",
        difficulty: 2
    },
    {
        question: "Qual a diferença entre medula óssea vermelha e amarela?",
        answer: "VERMELHA: produz hemácias, plaquetas e granulócitos (combate infecções) - ativa\nAMARELA: é gordurosa (tutano), substitui a medula vermelha ao longo do tempo em alguns ossos - inativa",
        topic: "Sistema Esquelético",
        difficulty: 2
    },
    
    // Crânio
    {
        question: "Quantos ossos tem o crânio e como se dividem?",
        answer: "Total de 22 ossos:\nNEUROCRÂNIO: 8 ossos (protege o cérebro)\nVICEROCRÂNIO: 14 ossos (face)\n*Ossos da audição (martelo, bigorna, estribo) não constam nessa contagem",
        topic: "Sistema Esquelético",
        difficulty: 2
    },
    {
        question: "Quais são os 8 ossos do neurocrânio?",
        answer: "Frontal (1), Parietal (2), Temporal (2), Occipital (1), Esfenoide (1), Etmoide (1)",
        topic: "Sistema Esquelético",
        difficulty: 3
    },
    {
        question: "Quais são os 14 ossos do vicerocrânio (face)?",
        answer: "Zigomático (2), Maxila (2), Nasal (2), Lacrimal (2), Vômer (1), Concha nasal (2), Mandíbula (1), Palatino (2)",
        topic: "Sistema Esquelético",
        difficulty: 3
    },
    
    // Ossos Especiais
    {
        question: "O que são ossos pneumáticos e quais são eles?",
        answer: "São ossos que contêm cavidades preenchidas por ar, chamadas SEIOS PARANASAIS, revestidas por mucosa e conectadas ao sistema respiratório. Exemplos: Frontal, Etmoide, Esfenoide, Maxilar",
        topic: "Sistema Esquelético",
        difficulty: 2
    },
    {
        question: "Quais são os ossos da audição e onde ficam?",
        answer: "Martelo, Bigorna e Estribo. Ficam localizados atrás do tímpano e são os MENORES ossos do corpo humano.",
        topic: "Sistema Esquelético",
        difficulty: 2
    },
    
    // Funções e Regeneração
    {
        question: "Quais são as 5 principais funções do sistema esquelético?",
        answer: "1) SUSTENTAÇÃO: auxilia na sustentação do corpo\n2) PROTEÇÃO: caixa torácica, vértebras, crânio\n3) LOCOMOÇÃO: junto com músculos movimentam o corpo\n4) ARMAZENAMENTO DE ÍONS: mantém níveis de cálcio\n5) PRODUÇÃO DE CÉLULAS SANGUÍNEAS: medula óssea",
        topic: "Sistema Esquelético",
        difficulty: 2
    },
    {
        question: "Como ocorre a regeneração óssea em fraturas?",
        answer: "Os ossos têm capacidade de regeneração após um período de imobilização. A tração muscular estimula os osteoblastos a produzir nova matriz óssea, reconstruindo o osso fraturado.",
        topic: "Sistema Esquelético",
        difficulty: 2
    },
    
    // ============================================
    // SENSAÇÃO E PERCEPÇÃO - PDF 2 (15 slides)
    // ============================================
    
    // Conceitos Fundamentais
    {
        question: "Qual a diferença entre Sensação e Percepção?",
        answer: "SENSAÇÃO: processo pelo qual receptores sensoriais e sistema nervoso recebem e representam energias de estímulos do ambiente (estímulos captados pelos sentidos)\nPERCEPÇÃO: processo de organização e interpretação das informações sensoriais, habilitando reconhecer objetos e eventos significativos (interpretação através das vivências)",
        topic: "Sensação e Percepção",
        difficulty: 1
    },
    {
        question: "Quais são as 4 características principais da Sensação?",
        answer: "1) Representa a fonte principal do conhecimento e desenvolvimento psíquico\n2) É a conexão do organismo com o mundo\n3) Ocorre a participação dos sentidos\n4) Varia de acordo com meio externo (adaptação) e interno (sensibilização)\n*Perda de um sentido permite aprimorar outros com o tempo",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    {
        question: "Quais são as 6 características principais da Percepção?",
        answer: "1) Não há percepção sem sensação\n2) Torna objetos conscientes por meio dos sentidos\n3) Gera interpretações da realidade (não a realidade em si)\n4) Carrega sentidos e significados permeados de emoção\n5) Dá significado aos estímulos a partir do histórico de vivências\n6) Consiste em aquisição, seleção, interpretação e organização das informações sensoriais",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    
    // Percepção do Tempo e Dor
    {
        question: "Quais são os tipos de percepção do tempo?",
        answer: "FENÔMENOS CÍCLICOS: pulsações do coração, ritmo da respiração, ciclo sono-vigília, surgimento da fome\nTEMPO CRONOLÓGICO: medição objetiva do tempo (relógio)\nTEMPO KAIRÓS: tempo subjetivo, qualitativo, momento oportuno",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    {
        question: "Como a atenção influencia a percepção da dor?",
        answer: "A dor é aumentada pela atenção que damos a ela. Fatores que influenciam:\n- Atenção focada na dor intensifica a percepção\n- Fatores socioculturais influenciam a percepção\n- Empatia pela dor alheia ativa áreas cerebrais similares\n- DISTRAÇÃO e PLACEBO aliviam a dor (a dor está no cérebro)",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    
    // Fatores que Influenciam a Percepção
    {
        question: "Quais são os 6 fatores internos que influenciam a percepção?",
        answer: "1) TRAÇOS DE PERSONALIDADE: características próprias\n2) HISTÓRIA DE VIDA: condições impostas ao longo da vida\n3) ESTADO EMOCIONAL: momento atual influi nas percepções\n4) ACUIDADE DOS SENTIDOS: perda de um sentido desenvolve outros\n5) CULTURA E MEIO: conhecimento específico em áreas\n6) CAMPO VISUAL: percebemos apenas objetos no campo visual",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    
    // Distorções na Percepção
    {
        question: "O que é Percepção Seletiva?",
        answer: "É quando interpretamos de maneira seletiva o estímulo a partir de nossos interesses, motivações e experiências pessoais. Filtramos a realidade baseado no que é relevante para nós.",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    {
        question: "O que é o fenômeno de Contraste na percepção?",
        answer: "É quando contrastamos ou comparamos estímulos atuais com outros já experienciados anteriormente. Nossa percepção é influenciada por experiências passadas similares.",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    {
        question: "O que é Ilusão perceptiva?",
        answer: "É a interpretação FALSA da realidade. Pode ocorrer devido a:\n- Incapacidade de isolar variáveis particulares do estímulo\n- Dar preferência a experiências anteriores ao invés das informações sensoriais atuais\n- Limitações dos nossos sistemas sensoriais",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    {
        question: "O que é o Efeito Halo?",
        answer: "É quando obtemos a impressão GERAL de uma pessoa através de apenas UMA característica da sua personalidade. Generalizamos uma característica para toda a pessoa (ex: pessoa bonita = pessoa boa).",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    {
        question: "Por que o estado psicológico é importante para a percepção?",
        answer: "O estado psicológico é um dos determinantes MAIS IMPORTANTES da percepção, podendo alterar SIGNIFICATIVAMENTE a interpretação e significação dos estímulos recebidos. Afeta como vemos e interpretamos o mundo.",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    
    // Consequências das Distorções
    {
        question: "Quais são as possíveis consequências das distorções perceptivas?",
        answer: "- Atrapalha o modo como interagimos com outros e com o ambiente\n- Pode levar a situações de risco\n- Dificuldades na capacidade de tomada de decisão\n- Desenvolvimento de fobias\n- Impactos negativos na socialização\n- Prejuízos nos processos cognitivos",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    
    // Transtornos Perceptivos
    {
        question: "O que é Dismorfia Corporal?",
        answer: "É uma insatisfação com a imagem corporal onde a pessoa enxerga defeitos no corpo que não existem ou são mínimos. Apenas ela percebe esses 'defeitos', há uma distorção da percepção da própria imagem.",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    {
        question: "O que é Anorexia Nervosa?",
        answer: "É um transtorno alimentar caracterizado por uma rígida e insuficiente dieta alimentar. Envolve distorção da percepção corporal, onde a pessoa se vê com sobrepeso mesmo estando abaixo do peso saudável.",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    {
        question: "O que é Alucinação?",
        answer: "É uma experiência sensorial SEM a existência de um objeto real. A pessoa vê, ouve, sente, cheira ou saboreia algo que não está presente na realidade externa.",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    
    // Tópicos de Pesquisa
    {
        question: "O que é Agnosia?",
        answer: "É a incapacidade de reconhecer ou identificar objetos, pessoas, sons, formas ou cheiros, apesar dos sentidos estarem funcionando normalmente. O problema está no processamento cerebral da informação sensorial, não nos órgãos sensoriais.",
        topic: "Sensação e Percepção",
        difficulty: 3
    },
    {
        question: "O que é Prosopagnosia?",
        answer: "É um tipo específico de agnosia: a incapacidade de reconhecer ROSTOS, incluindo rostos familiares e até o próprio rosto. Também chamada de 'cegueira facial'. A pessoa vê o rosto mas não consegue identificar quem é.",
        topic: "Sensação e Percepção",
        difficulty: 3
    },
    
    // ============================================
    // SENSAÇÃO E PERCEPÇÃO - PDF 3 (Continuação - 41 páginas)
    // ============================================
    
    // Teoria da Gestalt e Boa Forma
    {
        question: "O que é a 'boa forma' na Teoria da Gestalt?",
        answer: "Para alcançar a boa forma, os elementos percebidos devem ter: EQUILÍBRIO, SIMETRIA, ESTABILIDADE e SIMPLICIDADE. O elemento deve ser apresentado em aspectos básicos que permitam sua decodificação (percepção clara).",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    {
        question: "O que é a relação figura-fundo na percepção?",
        answer: "Quanto mais clara estiver a forma (boa forma), mais clara será a separação entre figura e fundo. Quando isso não ocorre, torna-se difícil distinguir o que é figura e o que é fundo (figuras ambíguas). Exemplo: taça ou dois perfis?",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    {
        question: "Qual a diferença entre meio geográfico e meio comportamental?",
        answer: "MEIO GEOGRÁFICO: o meio físico em termos objetivos, a realidade como ela é\nMEIO COMPORTAMENTAL: resultado da interação do indivíduo com o meio físico, implica a INTERPRETAÇÃO através das forças da percepção (equilíbrio, simetria, estabilidade, simplicidade)\n*O comportamento é desencadeado pela percepção do meio comportamental",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    
    // Campo Psicológico e Princípios da Gestalt
    {
        question: "O que é o campo psicológico na Teoria da Gestalt?",
        answer: "É um campo de força que nos leva a procurar a boa forma. Funciona como um campo eletromagnético (atração/repulsão). Tem uma tendência que garante a busca da melhor forma possível em situações não estruturadas.",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    {
        question: "Quais são os 3 princípios da organização perceptual da Gestalt?",
        answer: "1) PROXIMIDADE: elementos mais próximos tendem a ser agrupados\n2) SEMELHANÇA: elementos semelhantes são agrupados\n3) FECHAMENTO: tendência de completar elementos faltantes da figura para garantir compreensão",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    {
        question: "Como funciona o princípio do fechamento na percepção?",
        answer: "Quando vemos parte de um objeto, ocorre uma tendência à RESTAURAÇÃO DO EQUILÍBRIO da forma, garantindo o entendimento. Buscamos fechamento, simetria e regularidade. Exemplo: conseguimos ler textos com letras faltando ou embaralhadas porque o cérebro preenche as lacunas.",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    {
        question: "Por que conseguimos ler textos com letras embaralhadas ou faltando?",
        answer: "A mente humana consegue PREENCHER AS LACUNAS e corrigir a ordem das palavras de acordo com o contexto. O cérebro funciona na totalidade, tem visão completa do todo, não enxerga coisas isoladamente. Isso é explicado pela Teoria da Gestalt.",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    
    // Os Sentidos Humanos
    {
        question: "Quais são os 7 sentidos humanos?",
        answer: "1) Visão\n2) Audição\n3) Olfato\n4) Paladar\n5) Tato\n6) VESTIBULAR (equilíbrio)\n7) PROPRIOCEPTIVO (consciência corporal)",
        topic: "Sensação e Percepção",
        difficulty: 1
    },
    {
        question: "O que é o sistema vestibular e qual sua função?",
        answer: "É formado por órgãos do OUVIDO INTERNO, responsável pela manutenção do EQUILÍBRIO. Detecta: balanço, gravidade, posição do corpo e distância. Permite ao indivíduo mover-se com segurança.",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    {
        question: "O que é o sistema proprioceptivo?",
        answer: "É o sistema sensorial que permite perceber localização, posição e orientação do corpo no espaço, reconhecer força muscular e movimento das articulações SEM USAR A VISÃO. Responsável pela CONSCIÊNCIA CORPORAL. Exemplo: movimentar o corpo de olhos fechados.",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    {
        question: "Como funciona o sistema visual e sua importância?",
        answer: "Inclui detectar e interpretar luz e imagem. O cérebro analisa e sintetiza as informações. A visão dá dimensão necessária para outros sentidos. Através dela aprendemos sobre o mundo, modulamos movimentos e aprendemos. Para processamento visual efetivo são importantes: vestibular e proprioceptivo.",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    {
        question: "Qual a importância do sistema auditivo?",
        answer: "Reconhece sons do ambiente. Fundamental para: entender, respeitar, obedecer e aprender sobre o ambiente. Essencial para entender sons da fala e falar (precisa ouvir para distinguir, interpretar e produzir sons e entonações). Para processamento auditivo efetivo são importantes: vestibular, proprioceptivo e tátil.",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    {
        question: "Como os sistemas olfativo e gustativo se relacionam?",
        answer: "Estão ENTRELAÇADOS: quando sentimos um cheiro forte e característico, somos capazes de sentir também o seu gosto. O olfato capta e reconhece odores, enquanto o paladar detecta 4 sabores básicos (doce, salgado, amargo, azedo). Todas as outras ricas recordações de sabores são promovidas pelo olfato.",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    {
        question: "Quais são os 4 sabores básicos detectados pelo paladar?",
        answer: "1) Doce\n2) Salgado\n3) Amargo\n4) Azedo\n*Todas as outras ricas recordações de sabores são promovidas pelo sistema olfativo",
        topic: "Sensação e Percepção",
        difficulty: 1
    },
    {
        question: "Qual a função do sistema tátil?",
        answer: "Responsável pela percepção de: temperatura, dor, pressão, texturas, formas e tamanhos. Sensações percebidas por terminações nervosas na pele e interpretadas pelo cérebro. EXTREMAMENTE IMPORTANTE na detecção de situações de perigo.",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    
    // Sensação - Processo Fisiológico
    {
        question: "O que é sensação como processo fisiológico?",
        answer: "É o processo pelo qual receptores sensoriais e sistema nervoso recebem e representam energias de estímulos do ambiente. Informações recebidas pelos órgãos dos sentidos - como respondem aos estímulos externos e como essas respostas são transmitidas ao cérebro.",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    {
        question: "Quais são as 3 etapas do processamento sensorial?",
        answer: "1) RECEBER estímulos sensoriais usando células receptoras especializadas\n2) TRANSFORMAR esses estímulos em impulsos neurais\n3) ENTREGAR a informação neural para o cérebro",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    {
        question: "O que é transdução sensorial?",
        answer: "É a CONVERSÃO de uma forma de energia para outra. Na sensação, é a transformação de energias de estímulo (visões, sons, cheiros) em IMPULSOS NEURAIS que o cérebro consegue interpretar.",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    {
        question: "O que é adaptação sensorial e por que ela ocorre?",
        answer: "Após exposição CONTÍNUA a um estímulo, nossas células nervosas disparam com menos frequência, e passamos a ter menos consciência dele. Receptores sensoriais estão alertas à NOVIDADE, ficam entediados com repetições e liberam atenção para percebermos coisas mais importantes. Exemplo: parar de sentir cheiro de mofo após minutos.",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    {
        question: "Qual a diferença prática entre sensação e percepção?",
        answer: "SENSAÇÃO: processo fisiológico inicial onde órgãos sensoriais captam estímulos (luz nos olhos, som nos ouvidos)\nPERCEPÇÃO: processo cognitivo que interpreta as sensações e dá significado a elas no cérebro (reconhecer rosto, identificar música, identificar objeto)",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    {
        question: "Por que paramos de notar os sapatos após usá-los por algum tempo?",
        answer: "Os sapatos promovem estimulação CONSTANTE. A adaptação sensorial nos permite focar nos estímulos que MUDAM. Nosso sistema sensorial prioriza novidades e mudanças, ignorando estímulos constantes e repetitivos.",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    
    // Percepção - Processo Psicológico
    {
        question: "Quais fatores psicológicos influenciam a percepção?",
        answer: "- Experiências e vivências\n- Motivação (expectativa)\n- Relações sociais\n- Ambiente (contexto)\n- Memórias\n- Atenção (estado de alerta)\n*A percepção é o processamento, organização e interpretação das informações sensoriais",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    {
        question: "Por que algumas áreas do corpo são mais sensíveis que outras?",
        answer: "Devido a:\n1) MAIOR QUANTIDADE DE RECEPTORES nas regiões mais sensíveis\n2) MAIOR QUANTIDADE DE NEURÔNIOS nas áreas corticais correspondentes no cérebro\nExemplo: mãos e lábios têm mais receptores que costas",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    {
        question: "Como percebemos o mundo segundo a psicologia da percepção?",
        answer: "Percebemos o mundo NÃO exatamente como ele é, mas como é ÚTIL para nós percebê-lo. Nossa percepção é moldada por necessidades, experiências e contexto, não apenas pela realidade objetiva.",
        topic: "Sensação e Percepção",
        difficulty: 2
    },
    
    // ============================================
    // TECIDOS E SISTEMA TEGUMENTAR - PDF 4 (38 páginas)
    // ============================================
    
    // Tipos de Tecidos
    {
        question: "Quais são os 5 principais tipos de tecidos do corpo humano?",
        answer: "1) EPITELIAL: recobre superfícies, reveste cavidades e forma glândulas\n2) CONJUNTIVO: protege, sustenta, une órgãos, armazena energia, imunidade\n3) MUSCULAR: força e movimento\n4) NERVOSO: detecta mudanças, impulsos nervosos\n5) ÓSSEO: estrutura, armazenamento, fabricação de células sanguíneas",
        topic: "Tecidos e Sistema Tegumentar",
        difficulty: 1
    },
    {
        question: "O que é homeostase e quais são os 4 sinais vitais?",
        answer: "HOMEOSTASE: garante que o ser humano está vivo através dos sinais vitais:\n1) Frequência respiratória\n2) Frequência cardíaca (pulso)\n3) Pressão arterial\n4) Temperatura corporal",
        topic: "Tecidos e Sistema Tegumentar",
        difficulty: 1
    },
    
    // Sistema Tegumentar - Conceitos Gerais
    {
        question: "Qual é o maior órgão do corpo humano e suas dimensões?",
        answer: "A PELE é o maior órgão do corpo humano:\n- Aproximadamente 2m² de área\n- 15% do peso corporal\n- É um tecido epitelial que reveste as superfícies do corpo",
        topic: "Tecidos e Sistema Tegumentar",
        difficulty: 1
    },
    {
        question: "Quais são as 3 camadas principais da pele?",
        answer: "1) EPIDERME: camada mais externa (origem ectoderme)\n2) DERME: camada intermediária (origem mesoderme)\n3) HIPODERME/TELA SUBCUTÂNEA: tecido subcutâneo abaixo da derme",
        topic: "Tecidos e Sistema Tegumentar",
        difficulty: 1
    },
    
    // Epiderme - Camadas
    {
        question: "Quais são as 5 camadas da epiderme (da mais profunda para a mais superficial)?",
        answer: "1) BASAL/GERMINATIVA: mais profunda, renovação celular\n2) ESPINHOSA: 5-10 camadas, células com projeções\n3) GRANULOSA: 3-5 camadas, grânulos de queratina\n4) LÚCIDA: células translúcidas (só em pele espessa)\n5) CÓRNEA: mais externa, células mortas descamando",
        topic: "Tecidos e Sistema Tegumentar",
        difficulty: 2
    },
    {
        question: "O que é a camada basal/germinativa e sua função?",
        answer: "É a camada MAIS PROFUNDA da epiderme, em contato com a derme. Responsável pela RENOVAÇÃO da epiderme com intensa atividade mitótica. Queratinócitos produzidos são empurrados para camadas superiores. Uma célula demora até 26 dias para chegar ao estrato córneo.",
        topic: "Tecidos e Sistema Tegumentar",
        difficulty: 2
    },
    {
        question: "Características da camada espinhosa da epiderme?",
        answer: "- 5 a 10 camadas de células cuboides/achatadas\n- Núcleo central\n- Projeções citoplasmáticas com filamentos de queratina\n- DESMOSSOMOS mantêm células unidas\n- Células tronco dos queratinócitos iniciados na camada basal",
        topic: "Tecidos e Sistema Tegumentar",
        difficulty: 2
    },
    {
        question: "O que caracteriza a camada granulosa?",
        answer: "- 3 a 5 camadas de células achatadas\n- Núcleo central\n- Citoplasma com grânulos basófilos/queratino-hialina\n- Produz QUERATINA (elasticidade e sustentação)\n- Grânulos lamelares formam BARREIRA que impede perda de água",
        topic: "Tecidos e Sistema Tegumentar",
        difficulty: 2
    },
    {
        question: "Características da camada lúcida?",
        answer: "- Evidente apenas na PELE ESPESSA (palmas e plantas)\n- Células achatadas, eosinófilas e translúcidas\n- Células SEM organelas e núcleo (digeridos por lisossomos)\n- Possui desmossomos (placas de proteínas que unem células)",
        topic: "Tecidos e Sistema Tegumentar",
        difficulty: 2
    },
    {
        question: "O que caracteriza a camada córnea?",
        answer: "- Camada MAIS EXTERNA da epiderme\n- Células MORTAS (anucleadas) e achatadas\n- Parede celular espessa\n- Grande quantidade de QUERATINA\n- Células continuamente descamando",
        topic: "Tecidos e Sistema Tegumentar",
        difficulty: 2
    },
    
    // Células da Epiderme
    {
        question: "Quais são os 4 tipos de células da epiderme e suas funções?",
        answer: "1) QUERATINÓCITOS (95%): produzem queratina\n2) MELANÓCITOS: produzem melanina (pigmento/cor da pele)\n3) CÉLULAS DE MERKEL: sensação do tato (região profunda)\n4) CÉLULAS DE LANGERHANS: proteção (fagocitose e ativação de linfócitos T)",
        topic: "Tecidos e Sistema Tegumentar",
        difficulty: 2
    },
    {
        question: "O que é queratina e sua função?",
        answer: "É uma PROTEÍNA FIBROSA que confere à pele: FIRMEZA, ELASTICIDADE e RESISTÊNCIA. Produzida pelos queratinócitos.",
        topic: "Tecidos e Sistema Tegumentar",
        difficulty: 1
    },
    {
        question: "Qual a função da melanina?",
        answer: "Produzida pelos melanócitos, é responsável por PROTEGER A PELE contra os danos causados pela RADIAÇÃO SOLAR (UV).",
        topic: "Tecidos e Sistema Tegumentar",
        difficulty: 1
    },
    {
        question: "Quanto tempo demora a renovação celular da epiderme?",
        answer: "De 30 a 45 dias em média. Uma célula basal demora até 26 dias para chegar ao estrato córneo, momento em que atingiu sua maturação.",
        topic: "Tecidos e Sistema Tegumentar",
        difficulty: 2
    },
    
    // Derme
    {
        question: "Quais são as 2 camadas da derme?",
        answer: "1) CAMADA PAPILAR: superior, tecido conjuntivo frouxo, com papilas que comunicam com epiderme, contém capilares, fibras elásticas e colágeno\n2) CAMADA RETICULAR: profunda, tecido conjuntivo denso, grande resistência e elasticidade, contém vasos, nervos, colágeno",
        topic: "Tecidos e Sistema Tegumentar",
        difficulty: 2
    },
    {
        question: "O que contém a camada papilar da derme?",
        answer: "- Tecido conjuntivo FROUXO\n- Papilas que fazem comunicação com epiderme\n- Capilares sanguíneos\n- Fibras elásticas\n- Fibras reticulares\n- COLÁGENO",
        topic: "Tecidos e Sistema Tegumentar",
        difficulty: 2
    },
    {
        question: "O que contém a camada reticular da derme?",
        answer: "- Tecido conjuntivo DENSO e modelado\n- Capilares sanguíneos\n- Fibras elásticas e COLÁGENO\n- Fibroblastos\n- Vasos linfáticos\n- Terminações nervosas\n- Confere grande RESISTÊNCIA e ELASTICIDADE",
        topic: "Tecidos e Sistema Tegumentar",
        difficulty: 2
    },
    
    // Terminações Nervosas
    {
        question: "Quais são os tipos de terminações nervosas na pele?",
        answer: "LIVRES: sensações mecânicas, térmicas e de dor\nENCAPSULADAS:\n- Paccini/Vater (profundo): pressão e vibração\n- Meissner (superficial): tato\n- Krause: frio, mucosas\n- Ruffini: calor",
        topic: "Tecidos e Sistema Tegumentar",
        difficulty: 2
    },
    
    // Hipoderme
    {
        question: "O que é a hipoderme e suas características?",
        answer: "Também chamada TELA SUBCUTÂNEA:\n- Tecido adiposo (adipócitos)\n- Vasos sanguíneos e raízes nervosas\n- Colágeno dá sustentação aos adipócitos\n- CONECTA a derme com a fáscia muscular",
        topic: "Tecidos e Sistema Tegumentar",
        difficulty: 2
    },
    {
        question: "Quais são as 4 funções da hipoderme?",
        answer: "1) RESERVA ENERGÉTICA\n2) ISOLANTE TÉRMICO (temperatura entre meios externo/interno)\n3) PROTEÇÃO MECÂNICA\n4) SÍNTESE HORMONAL",
        topic: "Tecidos e Sistema Tegumentar",
        difficulty: 2
    },
    
    // Anexos da Pele - Pelos
    {
        question: "Quais são os anexos da pele?",
        answer: "1) PELOS\n2) GLÂNDULAS (sebáceas, sudoríparas, ceruminosas, mamárias)\n3) UNHAS",
        topic: "Tecidos e Sistema Tegumentar",
        difficulty: 1
    },
    {
        question: "Qual a estrutura e função dos pelos?",
        answer: "ESTRUTURA: haste, raiz, raiz germinativa, folículo piloso\nFUNÇÕES:\n- Proteção\n- Manutenção da temperatura corporal\n- Sensibilidade ao toque leve",
        topic: "Tecidos e Sistema Tegumentar",
        difficulty: 2
    },
    
    // Glândulas
    {
        question: "O que são glândulas sebáceas e suas funções?",
        answer: "- Associadas ao FOLÍCULO PILOSO\n- Produzem SEBO que cobre os pelos\n- Evitam que pelos sejam frágeis e quebradiços\n- Impedem evaporação excessiva de água\n- Mantêm pele macia e flexível\n- INIBEM crescimento bacteriano",
        topic: "Tecidos e Sistema Tegumentar",
        difficulty: 2
    },
    {
        question: "Quais são os 2 tipos de glândulas sudoríparas?",
        answer: "1) ÉCRINA/MERÓCRINA: ducto desemboca em poro na superfície da pele, ajuste térmico\n2) APÓCRINA: virilha, axilas, barba masculina, inativas até puberdade, ducto desemboca no folículo piloso",
        topic: "Tecidos e Sistema Tegumentar",
        difficulty: 2
    },
    {
        question: "O que são glândulas ceruminosas?",
        answer: "Encontradas nos CANAIS AUDITIVOS dos ouvidos, secretam o CERUME que atua como PROTEÇÃO.",
        topic: "Tecidos e Sistema Tegumentar",
        difficulty: 1
    },
    {
        question: "Como funcionam as glândulas mamárias?",
        answer: "Secretam o LEITE MATERNO. São ativadas através de estímulos dos hormônios PROLACTINA e OCITOCINA.",
        topic: "Tecidos e Sistema Tegumentar",
        difficulty: 2
    },
    
    // Unhas
    {
        question: "O que são unhas e suas funções?",
        answer: "Formadas por proteínas de QUERATINA rígida e transparente (lâminas queratinizadas).\nFUNÇÕES:\n- Manipulação de pequenos objetos\n- Auxilia movimentos finos\n- Protege a falange distal",
        topic: "Tecidos e Sistema Tegumentar",
        difficulty: 2
    },
    
    // Tipos de Receptores
    {
        question: "Quais são os 5 tipos de receptores sensoriais e suas funções?",
        answer: "1) MECANORRECEPTORES: compressão/estiramento\n2) TERMORRECEPTORES: alterações de temperatura (frio/calor)\n3) NOCICEPTORES: detectam danos nos tecidos (dor)\n4) ELETROMAGNÉTICOS: luz na retina\n5) QUIMIORRECEPTORES: gosto, cheiro, O2, CO2, osmolaridade",
        topic: "Tecidos e Sistema Tegumentar",
        difficulty: 2
    },
    
    // Funções do Sistema Tegumentar
    {
        question: "Quais são as 7 principais funções do sistema tegumentar?",
        answer: "1) INTEGRIDADE: proteção, resistência e barreira\n2) REVESTIMENTO do corpo\n3) TERMORREGULAÇÃO: sudorese, vasoconstrição/vasodilatação\n4) ABSORÇÃO UV: melanina\n5) DETECÇÃO SENSORIAL: corpúsculos táteis\n6) EXCREÇÃO: produz vitamina D, suor e sebo\n7) IMUNOLÓGICO: células de Langerhans",
        topic: "Tecidos e Sistema Tegumentar",
        difficulty: 2
    },
    
    // ============================================
    // CONCEITOS ANATÔMICOS BÁSICOS - PDF 5 (29 páginas)
    // ============================================
    
    // Definição e Terminologia
    {
        question: "O que significa a palavra Anatomia?",
        answer: "Do latim 'Dissecare': DIS (separadamente) + SECARE (cortar). É a ciência que estuda a ESTRUTURA e FORMA do corpo através da dissecação.",
        topic: "Conceitos Anatômicos",
        difficulty: 1
    },
    {
        question: "Quais são as principais abreviações anatômicas?",
        answer: "A. = artéria, Aa. = artérias\nLig. = ligamento, Ligg. = ligamentos\nM. = músculo, Mm. = músculos\nN. = nervo, Nn. = nervos\nR. = ramo, Rr. = ramos\nV. = veia, Vv. = veias",
        topic: "Conceitos Anatômicos",
        difficulty: 1
    },
    
    // Variações Anatômicas
    {
        question: "O que é variação anatômica?",
        answer: "É a diferença na ESTRUTURA que NÃO altera a FUNÇÃO. Ocorre devido a: idade, sexo, etnia, biotipo e evolução. Deve ser considerada no exame físico, diagnóstico e tratamento.",
        topic: "Conceitos Anatômicos",
        difficulty: 2
    },
    {
        question: "Quais são os 3 biotipos humanos?",
        answer: "1) BREVILÍNEO: baixo e forte, tronco prevalece sobre membros\n2) LONGELÍNEO: alto e magro, membros prevalecem sobre tronco\n3) NORMILÍNEO: atlético, proporções intermediárias",
        topic: "Conceitos Anatômicos",
        difficulty: 2
    },
    {
        question: "Qual a diferença entre anomalia e monstruosidade?",
        answer: "ANOMALIA: variação morfológica com perturbação funcional (ex: fenda labial e palatina)\nMONSTRUOSIDADE: alteração na estrutura e função geralmente incompatível com a vida (ex: anencefalia)",
        topic: "Conceitos Anatômicos",
        difficulty: 2
    },
    
    // Posição Anatômica
    {
        question: "Descreva a posição anatômica padrão.",
        answer: "- Posição ereta\n- Face voltada para frente\n- Olhar dirigido para horizonte\n- Membros superiores pendentes ao longo do corpo\n- Palma da mão voltada para frente\n- Membros inferiores unidos\n- Pontas dos pés dirigidas para frente",
        topic: "Conceitos Anatômicos",
        difficulty: 1
    },
    
    // Termos de Posição e Direção
    {
        question: "Explique os termos: médio, mediana, medial e lateral.",
        answer: "MÉDIO: ao meio de duas estruturas (ex: falange média)\nMEDIANA: está no plano mediano (ex: boca, nariz)\nMEDIAL: mais próximo ao plano mediano (ex: olhos)\nLATERAL: mais distante do plano mediano (ex: orelhas)\nINTERMÉDIA: entre medial e lateral",
        topic: "Conceitos Anatômicos",
        difficulty: 2
    },
    {
        question: "Explique os termos: anterior, posterior, superior e inferior.",
        answer: "ANTERIOR: mais próximo ao plano anterior (ex: ponta dos pés)\nPOSTERIOR: mais próximo ao plano posterior (ex: coluna vertebral)\nSUPERIOR/CRANIAL: próximo ao plano superior (crânio)\nINFERIOR/CAUDAL: próximo ao plano inferior (pés)",
        topic: "Conceitos Anatômicos",
        difficulty: 2
    },
    {
        question: "Explique os termos: proximal e distal.",
        answer: "PROXIMAL: estrutura mais próxima à raiz do membro ou tronco (cíngulo)\nDISTAL: estrutura mais distante da raiz do membro ou tronco\n*Usados principalmente para membros",
        topic: "Conceitos Anatômicos",
        difficulty: 2
    },
    {
        question: "Explique os termos: superficial, profundo e interno.",
        answer: "SUPERFICIAL: próximo à superfície do corpo (ex: pele)\nPROFUNDO: distante da superfície\nINTERNO: voltado para dentro de uma cavidade\nINTERMÉDIO: entre superficial e profundo",
        topic: "Conceitos Anatômicos",
        difficulty: 2
    },
    
    // Segmentos do Corpo
    {
        question: "Quais são os principais segmentos do corpo humano?",
        answer: "1) CABEÇA: região facial e craniana (orbital, nasal, oral, auricular)\n2) PESCOÇO: sustenta e movimenta cabeça, liga ao tórax\n3) TRONCO: tórax, abdome, região pélvica/períneo\n4) MEMBROS: superiores (braços) e inferiores (pernas)",
        topic: "Conceitos Anatômicos",
        difficulty: 1
    },
    
    // Planos de Secção
    {
        question: "Quais são os 3 planos de secção do corpo e seus eixos?",
        answer: "1) SAGITAL/MEDIANO: divide em direita e esquerda (eixo látero-lateral)\n2) FRONTAL/CORONAL: divide em anterior e posterior (eixo ântero-posterior)\n3) TRANSVERSAL: divide em superior e inferior (eixo longitudinal/crânio-caudal)",
        topic: "Conceitos Anatômicos",
        difficulty: 2
    },
    
    // Decúbitos
    {
        question: "Quais são os 3 tipos de decúbito (corpo deitado)?",
        answer: "1) DECÚBITO VENTRAL: deitado de bruços (face para baixo)\n2) DECÚBITO DORSAL: deitado de costas (face para cima)\n3) DECÚBITO LATERAL: deitado de lado (direito ou esquerdo)",
        topic: "Conceitos Anatômicos",
        difficulty: 1
    },
    
    // Lateralidade
    {
        question: "Explique os termos de lateralidade.",
        answer: "UNILATERAL: apenas um lado (D ou E)\nBILATERAL: ambos os lados (D e E)\nIPSILATERAL: mesmo lado\nCONTRALATERAL: lado contrário/oposto",
        topic: "Conceitos Anatômicos",
        difficulty: 2
    },
    
    // Cavidades do Corpo
    {
        question: "O que são cavidades do corpo e qual sua função?",
        answer: "São espaços no interior do corpo separados por ossos, músculos ou ligamentos. Funções: PROTEÇÃO, SEPARAÇÃO e SUSTENTAÇÃO de órgãos internos.",
        topic: "Conceitos Anatômicos",
        difficulty: 2
    },
    {
        question: "Quais são as 2 subdivisões da cavidade dorsal?",
        answer: "1) CAVIDADE CRANIANA: contém o encéfalo\n2) CANAL VERTEBRAL: contém a medula espinal",
        topic: "Conceitos Anatômicos",
        difficulty: 1
    },
    {
        question: "O que é a cavidade torácica e seu limite?",
        answer: "Cavidade que contém órgãos do tórax (vísceras). O DIAFRAGMA é o assoalho (limite inferior) da cavidade torácica.",
        topic: "Conceitos Anatômicos",
        difficulty: 1
    },
    {
        question: "Como se divide a cavidade abdominopélvica?",
        answer: "LIMITE SUPERIOR: diafragma\nPORÇÃO ABDOMINAL (superior): estômago, baço, fígado, vesícula biliar, intestino delgado, parte do intestino grosso\nPORÇÃO PÉLVICA (inferior): bexiga urinária, parte do intestino grosso, sistemas reprodutivos",
        topic: "Conceitos Anatômicos",
        difficulty: 2
    },
    
    // ============================================
    // SISTEMA MUSCULAR - PDF 6 (48 páginas)
    // ============================================
    
    // Tipos de Músculos
    {
        question: "Quais são os 3 principais tipos de músculos e seu controle?",
        answer: "1) ESQUELÉTICO: estriado, VOLUNTÁRIO, movimenta ossos\n2) CARDÍACO: estriado, INVOLUNTÁRIO, exclusivo do coração\n3) LISO: não estriado, INVOLUNTÁRIO, movimento lento/peristáltico",
        topic: "Sistema Muscular",
        difficulty: 1
    },
    {
        question: "Características do músculo estriado esquelético?",
        answer: "- Células alongadas, fusiformes (fibras) e MULTINUCLEADAS\n- Presos aos ossos através de TENDÕES\n- Movimentam ossos por contração (alavanca)\n- CONTRAÇÃO RÁPIDA\n- Mais de 400 músculos esqueléticos no corpo\n- Controle VOLUNTÁRIO",
        topic: "Sistema Muscular",
        difficulty: 2
    },
    {
        question: "Características do músculo cardíaco?",
        answer: "- Células alongadas, RAMIFICADAS, MONONUCLEADAS\n- Estriações transversais\n- Unidos por DISCOS INTERCALARES (garantem contração total)\n- CONTRAÇÃO LENTA, involuntária, vigorosa e rápida\n- Movimento: sístole (contração) / diástole (relaxamento)\n- Envoltório: PERICÁRDIO",
        topic: "Sistema Muscular",
        difficulty: 2
    },
    {
        question: "Características do músculo liso?",
        answer: "- Células alongadas, fusiformes, NÚCLEO CENTRALIZADO\n- Inervação: SN Simpático e Parassimpático\n- CONTRAÇÃO INVOLUNTÁRIA, lenta e rítmica\n- Reveste paredes de órgãos (traqueia, estômago, bexiga, útero, intestinos)\n- Envoltório: TÚNICA ADVENTÍCIA\n- Movimento: PERISTALTISMO",
        topic: "Sistema Muscular",
        difficulty: 2
    },
    
    // Componentes Anatômicos
    {
        question: "Quais são os 3 componentes anatômicos do músculo esquelético?",
        answer: "1) VENTRE MUSCULAR: parte vermelha (fibras musculares)\n2) TENDÃO/APONEUROSE: parte branca (fixação)\n3) FÁSCIA MUSCULAR: membrana que isola as fibras\nFixações: músculo-osso, músculo-músculo, músculo-pele",
        topic: "Sistema Muscular",
        difficulty: 2
    },
    {
        question: "O que é aponeurose?",
        answer: "Membrana fibrosa em formato de LÂMINA por onde músculos se fixam no esqueleto. Composta de fibras colágenas compactas entremeadas por tecido conjuntivo frouxo. Comum em músculos planos com fibras paralelas.",
        topic: "Sistema Muscular",
        difficulty: 2
    },
    {
        question: "O que é tendão e suas características?",
        answer: "Forma de CORDAS ou TIRAS nas extremidades dos músculos. Características:\n- Alongamento das fibras musculares e tecido conjuntivo\n- Formado de fibras colágenas (tecido conjuntivo denso)\n- Suprimento vascular escasso (BRANCOS)\n- Muito RESISTENTES e praticamente INEXTENSÍVEIS",
        topic: "Sistema Muscular",
        difficulty: 2
    },
    {
        question: "O que é fáscia muscular?",
        answer: "Membrana composta por TECIDO CONJUNTIVO que ISOLA as fibras musculares, não permitindo que entrem em contato com músculos adjacentes. Separa e organiza os músculos.",
        topic: "Sistema Muscular",
        difficulty: 2
    },
    {
        question: "O que são retináculos?",
        answer: "São espessamentos TRANSVERSAIS da fáscia que RETÊM os tendões, evitando que se curvem para fora da posição durante a atividade muscular.",
        topic: "Sistema Muscular",
        difficulty: 2
    },
    
    // Contração e Modificações
    {
        question: "O que é necessário para a contração muscular?",
        answer: "1) NEURÔNIO MOTOR: fornece estímulos para contração\n2) VASOS SANGUÍNEOS: carregam nutrientes/energia e removem resíduos da contração",
        topic: "Sistema Muscular",
        difficulty: 2
    },
    {
        question: "Qual a diferença entre hipertrofia e atrofia muscular?",
        answer: "HIPERTROFIA: AUMENTO do volume das células (aumento das miofibrilas) - exercício\nATROFIA: DIMINUIÇÃO do volume das células (diminuição das miofibrilas) - ex: perda de inervação, desuso",
        topic: "Sistema Muscular",
        difficulty: 2
    },
    
    // Classificação Muscular
    {
        question: "Quais são os 6 critérios de classificação muscular?",
        answer: "1) AÇÃO: tipo de movimento (flexão, extensão, etc)\n2) FUNÇÃO: agonista, antagonista, sinergista, fixador\n3) VENTRES: número de ventres musculares\n4) ARRANJO DE FIBRAS: paralelas ou oblíquas\n5) ORIGEM: número de tendões de origem\n6) INSERÇÃO: número de tendões de inserção",
        topic: "Sistema Muscular",
        difficulty: 2
    },
    {
        question: "Explique a classificação muscular quanto à função.",
        answer: "AGONISTA: realiza a ação principal (flexão/extensão)\nSINERGISTA: auxilia o agonista no movimento\nANTAGONISTA: localizado do lado contrário da articulação\nFIXADORES: estabiliza a origem do agonista para maior eficiência",
        topic: "Sistema Muscular",
        difficulty: 2
    },
    {
        question: "Quais são os 5 tipos de músculos com fibras paralelas?",
        answer: "1) LONGOS: comprimento > largura (ex: esternocleidomastóideo)\n2) FUSIFORMES: parte média mais espessa (ex: bíceps braquial)\n3) LARGOS: comprimento ≈ largura (ex: glúteo máximo)\n4) EM LEQUE/TRIANGULARES: convergem em tendão central (ex: peitoral maior)\n5) ORBICULARES/CIRCULARES: formam esfíncteres (ex: orbicular da boca)",
        topic: "Sistema Muscular",
        difficulty: 2
    },
    {
        question: "Quais são os tipos de músculos com fibras oblíquas (penados)?",
        answer: "1) UNIPENADO: fibras de um lado do tendão (ex: semimembranoso)\n2) BIPENADO: fibras de ambos os lados (ex: gastrocnêmio)\n3) MULTIPENADO: múltiplas direções (ex: deltóide)",
        topic: "Sistema Muscular",
        difficulty: 2
    },
    {
        question: "Como se classifica músculo quanto à origem e inserção?",
        answer: "ORIGEM: número de tendões de origem\n- Bíceps: 2 origens\n- Tríceps: 3 origens\n- Quadríceps: 4 origens\n\nINSERÇÃO: número de tendões de inserção\n- Ex: extensor comum dos dedos (múltiplas inserções)",
        topic: "Sistema Muscular",
        difficulty: 2
    },
    
    // Funções Gerais
    {
        question: "Quais são as 6 funções gerais dos músculos?",
        answer: "1) MOVIMENTO: alavanca com ossos e articulações\n2) MANTER POSTURA: grau constante de contração\n3) PROTEÇÃO: de ossos e órgãos internos\n4) CONTROLE CORPORAL: movimentos e equilíbrio\n5) MANUTENÇÃO TEMPERATURA: calor através do movimento\n6) FUNÇÕES VITAIS: cardíaco garante circulação sanguínea",
        topic: "Sistema Muscular",
        difficulty: 2
    },
    {
        question: "Quantos músculos esqueléticos temos e qual porcentagem da massa corporal?",
        answer: "Aproximadamente 400 MÚSCULOS ESQUELÉTICOS, representando 40% a 60% da MASSA CORPORAL. Geralmente organizados em PARES no organismo.",
        topic: "Sistema Muscular",
        difficulty: 1
    },
    
    // ============================================
    // SISTEMA DIGESTÓRIO
    // ============================================
    {
        question: "Quais são as duas divisões do trato gastrointestinal?",
        answer: "TRATO SUPERIOR: boca, faringe, esôfago e estômago\nTRATO INFERIOR: intestino delgado e intestino grosso",
        topic: "Sistema Digestório",
        difficulty: 1
    },
    {
        question: "O que é o bolo alimentar?",
        answer: "Massa formada na boca pela mastigação e mistura com saliva, pronta para ser deglutida.",
        topic: "Sistema Digestório",
        difficulty: 1
    },
    {
        question: "O que é o quimo?",
        answer: "Massa pastosa e ácida resultante da ação do suco gástrico sobre o bolo alimentar no estômago.",
        topic: "Sistema Digestório",
        difficulty: 1
    },
    {
        question: "O que é o quilo?",
        answer: "Produto da digestão no intestino delgado, resultado da ação do suco pancreático e bile sobre o quimo, pronto para absorção.",
        topic: "Sistema Digestório",
        difficulty: 1
    },
    {
        question: "Quais são as três porções do intestino delgado?",
        answer: "1) DUODENO: primeira porção, recebe bile e suco pancreático\n2) JEJUNO: porção média\n3) ÍLEO: porção final, conecta ao intestino grosso",
        topic: "Sistema Digestório",
        difficulty: 2
    },
    {
        question: "Qual a função da bile?",
        answer: "Emulsificar gorduras (quebrar em gotículas menores) para facilitar a digestão por lipases. Produzida no fígado e armazenada na vesícula biliar.",
        topic: "Sistema Digestório",
        difficulty: 2
    },
    {
        question: "O que são movimentos peristálticos?",
        answer: "Contrações musculares involuntárias e coordenadas que impulsionam o alimento ao longo do trato digestório.",
        topic: "Sistema Digestório",
        difficulty: 2
    },
    {
        question: "Qual a função do intestino grosso?",
        answer: "Absorver água e eletrólitos, formar e armazenar fezes, e abrigar bactérias benéficas da flora intestinal.",
        topic: "Sistema Digestório",
        difficulty: 2
    },
    {
        question: "O que é a digestão mecânica?",
        answer: "Quebra física dos alimentos através de mastigação, movimentos peristálticos e contrações estomacais.",
        topic: "Sistema Digestório",
        difficulty: 1
    },
    {
        question: "O que é a digestão química?",
        answer: "Quebra de moléculas complexas em moléculas simples através de enzimas digestivas (amilase, pepsina, lipase, etc).",
        topic: "Sistema Digestório",
        difficulty: 1
    },
    
    // ============================================
    // SISTEMA URINÁRIO
    // ============================================
    {
        question: "Quais são os órgãos do sistema urinário?",
        answer: "RINS (2): filtram o sangue\nURETERES (2): transportam urina dos rins à bexiga\nBEXIGA: armazena urina\nURETRA: elimina urina para o exterior",
        topic: "Sistema Urinário",
        difficulty: 1
    },
    {
        question: "O que é o néfron?",
        answer: "Unidade funcional do rim. Cada rim possui 1 a 1,2 milhões de néfrons responsáveis pela filtração do sangue e formação da urina.",
        topic: "Sistema Urinário",
        difficulty: 1
    },
    {
        question: "Quais são as partes do néfron?",
        answer: "1) GLOMÉRULO: rede de capilares onde ocorre filtração\n2) CÁPSULA DE BOWMAN: envolve o glomérulo\n3) TÚBULO CONTORCIDO PROXIMAL: reabsorção\n4) ALÇA DE HENLE: concentração da urina\n5) TÚBULO CONTORCIDO DISTAL: ajuste fino\n6) DUCTO COLETOR: coleta urina",
        topic: "Sistema Urinário",
        difficulty: 2
    },
    {
        question: "Quantos litros de sangue os rins filtram por dia?",
        answer: "Aproximadamente 180 LITROS por dia, mas apenas 1 a 2 litros se tornam urina. O resto é reabsorvido.",
        topic: "Sistema Urinário",
        difficulty: 1
    },
    {
        question: "O que é reabsorvido pelos néfrons?",
        answer: "ÁGUA (99%), GLICOSE, AMINOÁCIDOS, SÓDIO, POTÁSSIO e outras substâncias úteis ao organismo.",
        topic: "Sistema Urinário",
        difficulty: 2
    },
    {
        question: "O que é eliminado na urina?",
        answer: "UREIA (metabolismo de proteínas), CREATININA (metabolismo muscular), ÁCIDO ÚRICO, AMÔNIA e excesso de sais.",
        topic: "Sistema Urinário",
        difficulty: 2
    },
    {
        question: "Quais são as funções dos rins além da filtração?",
        answer: "1) Regulação do pH sanguíneo\n2) Controle da pressão arterial (renina)\n3) Produção de eritropoietina (EPO) para glóbulos vermelhos\n4) Ativação da vitamina D",
        topic: "Sistema Urinário",
        difficulty: 2
    },
    {
        question: "O que é o trígono vesical?",
        answer: "Área triangular na base da bexiga formada pelos dois óstios dos ureteres (entrada) e o óstio da uretra (saída).",
        topic: "Sistema Urinário",
        difficulty: 2
    },
    {
        question: "Qual a diferença entre uretra masculina e feminina?",
        answer: "MASCULINA: 20cm, passa pela próstata, tem função urinária E reprodutiva\nFEMININA: 4cm, apenas função urinária, maior risco de infecção",
        topic: "Sistema Urinário",
        difficulty: 2
    },
    {
        question: "O que causa cálculo renal (pedra nos rins)?",
        answer: "Concentração alta de cristais (oxalato de cálcio, ácido úrico) na urina, geralmente por desidratação ou dieta inadequada.",
        topic: "Sistema Urinário",
        difficulty: 2
    },
    
    // ============================================
    // SISTEMA TEGUMENTAR
    // ============================================
    {
        question: "Quais são as três camadas da pele?",
        answer: "1) EPIDERME: camada mais externa, sem vasos sanguíneos\n2) DERME: camada intermediária com vasos, nervos e anexos\n3) HIPODERME: camada profunda de tecido adiposo",
        topic: "Sistema Tegumentar",
        difficulty: 1
    },
    {
        question: "O que é a melanina?",
        answer: "Pigmento produzido pelos melanócitos na camada basal da epiderme. Protege contra raios UV e determina a cor da pele.",
        topic: "Sistema Tegumentar",
        difficulty: 1
    },
    {
        question: "O que é a queratina?",
        answer: "Proteína impermeabilizante produzida pelos queratinócitos na epiderme. Confere resistência e proteção à pele.",
        topic: "Sistema Tegumentar",
        difficulty: 1
    },
    {
        question: "Quais são os anexos da pele?",
        answer: "1) PELOS\n2) UNHAS\n3) GLÂNDULAS SEBÁCEAS (produzem sebo)\n4) GLÂNDULAS SUDORÍPARAS (produzem suor)",
        topic: "Sistema Tegumentar",
        difficulty: 1
    },
    {
        question: "Quais são as cinco camadas da epiderme?",
        answer: "De fora para dentro:\n1) CÓRNEA: células mortas queratinizadas\n2) LÚCIDA: apenas em pele espessa\n3) GRANULOSA: células com grânulos\n4) ESPINHOSA: células com desmossomos\n5) BASAL: células em divisão e melanócitos",
        topic: "Sistema Tegumentar",
        difficulty: 3
    },
    {
        question: "Como a pele regula a temperatura corporal?",
        answer: "CALOR: vasodilatação + sudorese (evaporação resfria)\nFRIO: vasoconstrição + piloereção (arrepio) + tremor muscular",
        topic: "Sistema Tegumentar",
        difficulty: 2
    },
    {
        question: "Qual a função das glândulas sebáceas?",
        answer: "Produzir SEBO que lubrifica e impermeabiliza a pele e pelos. Conectadas aos folículos pilosos.",
        topic: "Sistema Tegumentar",
        difficulty: 2
    },
    {
        question: "Qual a função das glândulas sudoríparas?",
        answer: "Produzir SUOR para regular temperatura corporal e eliminar resíduos (ureia, sais). Existem dois tipos: écrinas (todo corpo) e apócrinas (axilas, virilha).",
        topic: "Sistema Tegumentar",
        difficulty: 2
    },
    {
        question: "Como a pele participa da síntese de vitamina D?",
        answer: "Raios UV (sol) convertem 7-desidrocolesterol em vitamina D3 na pele. Essencial para absorção de cálcio.",
        topic: "Sistema Tegumentar",
        difficulty: 2
    },
    {
        question: "Quais são as fases da cicatrização?",
        answer: "1) HEMOSTASIA: coagulação\n2) INFLAMAÇÃO: limpeza da ferida\n3) PROLIFERAÇÃO: formação de tecido novo\n4) REMODELAÇÃO: organização do colágeno",
        topic: "Sistema Tegumentar",
        difficulty: 3
    },
    
    // ============================================
    // PROCESSOS PSICOLÓGICOS BÁSICOS
    // ============================================
    
    // PENSAMENTO E SOLUÇÃO DE PROBLEMAS
    {
        question: "O que é pensamento?",
        answer: "Processo mental de manipular informações para formar conceitos, tomar decisões, resolver problemas e criar ideias.",
        topic: "Pensamento e Solução de Problemas",
        difficulty: 1
    },
    {
        question: "Quais são os tipos de pensamento?",
        answer: "1) CONVERGENTE: busca uma resposta correta\n2) DIVERGENTE: gera múltiplas soluções criativas\n3) CRÍTICO: avalia informações logicamente\n4) CRIATIVO: produz ideias originais",
        topic: "Pensamento e Solução de Problemas",
        difficulty: 2
    },
    {
        question: "O que são heurísticas?",
        answer: "Atalhos mentais que simplificam decisões complexas. São rápidos mas podem levar a erros (vieses cognitivos).",
        topic: "Pensamento e Solução de Problemas",
        difficulty: 2
    },
    {
        question: "O que é o viés de confirmação?",
        answer: "Tendência de buscar, interpretar e lembrar informações que confirmam nossas crenças pré-existentes, ignorando evidências contrárias.",
        topic: "Pensamento e Solução de Problemas",
        difficulty: 2
    },
    {
        question: "O que é fixação funcional?",
        answer: "Dificuldade de ver objetos além de sua função usual, limitando a criatividade na solução de problemas.",
        topic: "Pensamento e Solução de Problemas",
        difficulty: 2
    },
    {
        question: "Quais são as etapas da solução de problemas?",
        answer: "1) IDENTIFICAÇÃO do problema\n2) DEFINIÇÃO e análise\n3) GERAÇÃO de alternativas\n4) AVALIAÇÃO das opções\n5) IMPLEMENTAÇÃO da solução\n6) AVALIAÇÃO dos resultados",
        topic: "Pensamento e Solução de Problemas",
        difficulty: 2
    },
    {
        question: "O que é insight?",
        answer: "Compreensão súbita da solução de um problema, o momento 'Aha!' quando a resposta aparece de repente.",
        topic: "Pensamento e Solução de Problemas",
        difficulty: 1
    },
    
    // EMOÇÕES
    {
        question: "O que são emoções?",
        answer: "Respostas complexas envolvendo experiência subjetiva, expressão fisiológica e comportamental a estímulos significativos.",
        topic: "Emoções",
        difficulty: 1
    },
    {
        question: "Quais são as emoções básicas segundo Paul Ekman?",
        answer: "ALEGRIA, TRISTEZA, RAIVA, MEDO, NOJO e SURPRESA. São universais e reconhecidas em todas as culturas.",
        topic: "Emoções",
        difficulty: 1
    },
    {
        question: "Qual a diferença entre emoção e sentimento?",
        answer: "EMOÇÃO: resposta automática e breve a estímulo\nSENTIMENTO: experiência consciente e duradoura da emoção",
        topic: "Emoções",
        difficulty: 2
    },
    {
        question: "O que é a Teoria de James-Lange?",
        answer: "Sentimos emoções PORQUE nosso corpo reage. Exemplo: corremos do perigo, então sentimos medo (não o contrário).",
        topic: "Emoções",
        difficulty: 2
    },
    {
        question: "O que é a Teoria de Cannon-Bard?",
        answer: "Emoção e resposta fisiológica ocorrem SIMULTANEAMENTE e independentemente, ambas originadas no tálamo.",
        topic: "Emoções",
        difficulty: 2
    },
    {
        question: "O que é a Teoria de Schachter-Singer (dois fatores)?",
        answer: "Emoção = ATIVAÇÃO FISIOLÓGICA + INTERPRETAÇÃO COGNITIVA da situação. A mesma ativação pode gerar emoções diferentes.",
        topic: "Emoções",
        difficulty: 2
    },
    {
        question: "O que é inteligência emocional?",
        answer: "Capacidade de: 1) Perceber emoções, 2) Usar emoções para facilitar pensamento, 3) Compreender emoções, 4) Regular emoções.",
        topic: "Emoções",
        difficulty: 2
    },
    {
        question: "Qual o papel da amígdala nas emoções?",
        answer: "Processa emoções, especialmente MEDO e RAIVA. Ativa respostas de luta ou fuga antes da consciência.",
        topic: "Emoções",
        difficulty: 2
    },
    
    // ENQUADRAMENTO
    {
        question: "O que é enquadramento (framing)?",
        answer: "A maneira como uma informação é apresentada, que pode influenciar decisões e julgamentos sem alterar os fatos objetivos.",
        topic: "Enquadramento",
        difficulty: 1
    },
    {
        question: "Exemplo de enquadramento em cirurgia:",
        answer: "'90% de taxa de sobrevivência' parece mais seguro que '10% de taxa de mortalidade', embora sejam estatisticamente idênticos.",
        topic: "Enquadramento",
        difficulty: 1
    },
    {
        question: "Exemplo de enquadramento em produtos:",
        answer: "Carne '75% magra' parece mais saudável que '25% de gordura', mas é a mesma composição.",
        topic: "Enquadramento",
        difficulty: 1
    },
    {
        question: "Como o enquadramento afetou planos de aposentadoria nos EUA?",
        answer: "Mudança de 'optar por participar' para 'optar por NÃO participar' aumentou inscrições de 49% para 86%. A inércia favorece a opção padrão.",
        topic: "Enquadramento",
        difficulty: 2
    },
    {
        question: "Por que o enquadramento funciona?",
        answer: "Explora vieses cognitivos como aversão à perda, efeito de ancoragem e tendência a aceitar opções padrão (inércia).",
        topic: "Enquadramento",
        difficulty: 2
    },
    
    // MEMÓRIA
    {
        question: "Quais são os três tipos de memória?",
        answer: "1) SENSORIAL: segundos, registro automático\n2) CURTO PRAZO (trabalho): 20-30 segundos, 7±2 itens\n3) LONGO PRAZO: permanente, capacidade ilimitada",
        topic: "Memória",
        difficulty: 1
    },
    {
        question: "O que é memória de trabalho?",
        answer: "Sistema que mantém e manipula informações temporariamente durante tarefas cognitivas. Inclui alça fonológica, esboço visuoespacial e executivo central.",
        topic: "Memória",
        difficulty: 2
    },
    {
        question: "Qual a diferença entre memória explícita e implícita?",
        answer: "EXPLÍCITA (declarativa): consciente, fatos e eventos\nIMPLÍCITA (não-declarativa): inconsciente, habilidades e hábitos",
        topic: "Memória",
        difficulty: 2
    },
    {
        question: "O que é memória episódica?",
        answer: "Memória de eventos pessoais específicos com contexto temporal e espacial. Exemplo: seu último aniversário.",
        topic: "Memória",
        difficulty: 2
    },
    {
        question: "O que é memória semântica?",
        answer: "Memória de conhecimento geral e fatos sem contexto pessoal. Exemplo: Paris é a capital da França.",
        topic: "Memória",
        difficulty: 2
    },
    {
        question: "Onde está localizado o hipocampo e qual sua função?",
        answer: "Localizado no lobo temporal medial. Essencial para formação de novas memórias explícitas e navegação espacial.",
        topic: "Memória",
        difficulty: 2
    },
    {
        question: "O que é o efeito de primazia e recência?",
        answer: "PRIMAZIA: lembramos melhor os primeiros itens (memória longo prazo)\nRECÊNCIA: lembramos melhor os últimos itens (memória curto prazo)",
        topic: "Memória",
        difficulty: 2
    },
    {
        question: "O que causa o esquecimento?",
        answer: "1) Decaimento temporal\n2) Interferência (proativa ou retroativa)\n3) Falha na recuperação\n4) Amnésia\n5) Repressão (teoria psicanalítica)",
        topic: "Memória",
        difficulty: 2
    },
    
    // MOTIVAÇÃO
    {
        question: "O que é motivação?",
        answer: "Processo que inicia, dirige e mantém comportamentos orientados a objetivos. Envolve fatores biológicos, emocionais, sociais e cognitivos.",
        topic: "Motivação",
        difficulty: 1
    },
    {
        question: "Qual a diferença entre motivação intrínseca e extrínseca?",
        answer: "INTRÍNSECA: vem de dentro, prazer na atividade\nEXTRÍNSECA: vem de fora, recompensas ou punições externas",
        topic: "Motivação",
        difficulty: 1
    },
    {
        question: "O que é a Hierarquia de Necessidades de Maslow?",
        answer: "Pirâmide de necessidades:\nBase: Fisiológicas, Segurança\nMeio: Sociais, Estima\nTopo: Autorrealização\nNecessidades inferiores devem ser satisfeitas primeiro.",
        topic: "Motivação",
        difficulty: 2
    },
    {
        question: "O que é a Teoria da Autodeterminação?",
        answer: "Motivação intrínseca requer satisfação de 3 necessidades psicológicas:\n1) AUTONOMIA\n2) COMPETÊNCIA\n3) PERTENCIMENTO",
        topic: "Motivação",
        difficulty: 2
    },
    {
        question: "O que é o efeito de superjustificação?",
        answer: "Recompensas externas podem DIMINUIR a motivação intrínseca. Exemplo: pagar criança para ler pode reduzir prazer natural pela leitura.",
        topic: "Motivação",
        difficulty: 2
    },
    {
        question: "O que são metas de aproximação e evitação?",
        answer: "APROXIMAÇÃO: buscar resultados positivos (ex: tirar nota alta)\nEVITAÇÃO: evitar resultados negativos (ex: não reprovar)",
        topic: "Motivação",
        difficulty: 2
    },
    
    // POR QUE O AMOR É IMPORTANTE
    {
        question: "Qual a tese central do livro 'Por que o amor é importante'?",
        answer: "O amor e cuidado afetivo nos primeiros anos são fatores BIOLÓGICOS essenciais para o desenvolvimento saudável do cérebro.",
        topic: "Por que o amor é importante",
        difficulty: 1
    },
    {
        question: "Quando são estabelecidas as fundações da vida emocional?",
        answer: "Durante a GESTAÇÃO e os DOIS PRIMEIROS ANOS de vida, quando o cérebro está em desenvolvimento acelerado.",
        topic: "Por que o amor é importante",
        difficulty: 1
    },
    {
        question: "O que é o 'cérebro social'?",
        answer: "Córtex pré-frontal orbital, região que se desenvolve quase inteiramente APÓS o nascimento e é moldada pelas experiências afetivas precoces.",
        topic: "Por que o amor é importante",
        difficulty: 2
    },
    {
        question: "Como o bebê nasce em termos de desenvolvimento cerebral?",
        answer: "Com cérebro muito IMATURO (apenas 25% do tamanho adulto), permitindo que experiências moldem sua estrutura.",
        topic: "Por que o amor é importante",
        difficulty: 1
    },
    {
        question: "O que é corregulação emocional?",
        answer: "Quando o cuidador regula as emoções do bebê (acalmando, confortando), ensinando-o gradualmente a se autorregular.",
        topic: "Por que o amor é importante",
        difficulty: 2
    },
    {
        question: "Como o estresse afeta o cérebro do bebê?",
        answer: "Cortisol cronicamente alto pode DANIFICAR o hipocampo e córtex pré-frontal, afetando memória e regulação emocional.",
        topic: "Por que o amor é importante",
        difficulty: 2
    },
    {
        question: "O que acontece quando bebês recebem interações positivas?",
        answer: "Liberam beta-endorfina e dopamina, neurotransmissores que ajudam o cérebro social a crescer e se desenvolver adequadamente.",
        topic: "Por que o amor é importante",
        difficulty: 2
    },
    {
        question: "O que é alexitimia?",
        answer: "Dificuldade em identificar e descrever emoções, frequentemente resultado de cuidados emocionalmente inadequados na infância.",
        topic: "Por que o amor é importante",
        difficulty: 2
    },
    {
        question: "O que a epigenética revela sobre experiências precoces?",
        answer: "O ambiente afetivo pode LIGAR ou DESLIGAR genes, alterando sua expressão de forma potencialmente transmissível às próximas gerações.",
        topic: "Por que o amor é importante",
        difficulty: 3
    },
    
    // ============================================
    // HISTÓRIA DA PSICOLOGIA
    // ============================================
    
    // PERSPECTIVAS TEÓRICAS INICIAIS
    {
        question: "Quando e onde foi fundado o primeiro laboratório de psicologia?",
        answer: "1879, em Leipzig, Alemanha, por Wilhelm Wundt. Marco do nascimento da psicologia científica.",
        topic: "Perspectivas Teóricas Iniciais",
        difficulty: 1
    },
    {
        question: "O que é estruturalismo?",
        answer: "Primeira escola de psicologia (Wundt, Titchener). Estudava a ESTRUTURA da consciência através da introspecção.",
        topic: "Perspectivas Teóricas Iniciais",
        difficulty: 1
    },
    {
        question: "O que é funcionalismo?",
        answer: "Escola americana (William James). Estudava a FUNÇÃO da consciência e como ela ajuda na adaptação ao ambiente.",
        topic: "Perspectivas Teóricas Iniciais",
        difficulty: 1
    },
    {
        question: "O que é behaviorismo?",
        answer: "Escola que estuda apenas comportamentos OBSERVÁVEIS, rejeitando introspecção. Fundada por John Watson, desenvolvida por Skinner.",
        topic: "Perspectivas Teóricas Iniciais",
        difficulty: 1
    },
    {
        question: "Qual a diferença entre condicionamento clássico e operante?",
        answer: "CLÁSSICO (Pavlov): associação entre estímulos\nOPERANTE (Skinner): comportamento modificado por consequências (reforço/punição)",
        topic: "Perspectivas Teóricas Iniciais",
        difficulty: 2
    },
    {
        question: "O que é a psicologia humanista?",
        answer: "Terceira força (Maslow, Rogers). Foca no potencial humano, crescimento pessoal e autorrealização. Reação ao behaviorismo e psicanálise.",
        topic: "Perspectivas Teóricas Iniciais",
        difficulty: 2
    },
    
    // GESTALT
    {
        question: "O que significa Gestalt?",
        answer: "Palavra alemã que significa 'forma' ou 'configuração'. Princípio: 'O todo é maior que a soma das partes'.",
        topic: "Gestalt",
        difficulty: 1
    },
    {
        question: "Quem foram os fundadores da Gestalt?",
        answer: "Max Wertheimer, Wolfgang Köhler e Kurt Koffka, na Alemanha no início do século XX.",
        topic: "Gestalt",
        difficulty: 1
    },
    {
        question: "Quais são os princípios de organização perceptual da Gestalt?",
        answer: "1) PROXIMIDADE: elementos próximos são agrupados\n2) SIMILARIDADE: elementos semelhantes são agrupados\n3) CONTINUIDADE: preferimos linhas contínuas\n4) FECHAMENTO: completamos figuras incompletas\n5) FIGURA-FUNDO: separamos objeto de fundo",
        topic: "Gestalt",
        difficulty: 2
    },
    {
        question: "O que é insight na Gestalt?",
        answer: "Compreensão súbita da solução, reorganização perceptual do problema. Estudado por Köhler em experimentos com chimpanzés.",
        topic: "Gestalt",
        difficulty: 2
    },
    
    // PSICANÁLISE
    {
        question: "Quem fundou a psicanálise?",
        answer: "Sigmund Freud, médico neurologista austríaco, no final do século XIX.",
        topic: "Psicanálise",
        difficulty: 1
    },
    {
        question: "Quais são as três instâncias da personalidade segundo Freud?",
        answer: "ID: impulsos inconscientes, princípio do prazer\nEGO: mediador consciente, princípio da realidade\nSUPEREGO: moral e ideais internalizados",
        topic: "Psicanálise",
        difficulty: 2
    },
    {
        question: "O que são mecanismos de defesa?",
        answer: "Estratégias inconscientes do ego para lidar com ansiedade e conflitos. Exemplos: repressão, negação, projeção, racionalização.",
        topic: "Psicanálise",
        difficulty: 2
    },
    {
        question: "Quais são os estágios psicossexuais de Freud?",
        answer: "1) ORAL (0-1 ano)\n2) ANAL (1-3 anos)\n3) FÁLICO (3-6 anos)\n4) LATÊNCIA (6-puberdade)\n5) GENITAL (puberdade+)",
        topic: "Psicanálise",
        difficulty: 2
    },
    {
        question: "O que é o complexo de Édipo?",
        answer: "Conflito na fase fálica envolvendo atração pelo genitor do sexo oposto e rivalidade com o do mesmo sexo.",
        topic: "Psicanálise",
        difficulty: 2
    },
    {
        question: "Quem foi Carl Jung e como diferia de Freud?",
        answer: "Discípulo de Freud que desenvolveu psicologia analítica. Enfatizou inconsciente COLETIVO e arquétipos, não apenas sexualidade.",
        topic: "Psicanálise",
        difficulty: 2
    },
    
    // PSICOLOGIA E PROFISSÃO
    {
        question: "Quando a profissão de psicólogo foi regulamentada no Brasil?",
        answer: "1962, pela Lei 4.119. Estabeleceu requisitos de formação e áreas de atuação.",
        topic: "Psicologia e Profissão",
        difficulty: 1
    },
    {
        question: "Quando foi criado o Conselho Federal de Psicologia (CFP)?",
        answer: "1971, para fiscalizar e regulamentar o exercício profissional da psicologia no Brasil.",
        topic: "Psicologia e Profissão",
        difficulty: 1
    },
    {
        question: "Quais são as principais áreas de atuação do psicólogo?",
        answer: "Clínica, Organizacional, Educacional, Jurídica, Esporte, Social, Hospitalar, Trânsito, entre outras.",
        topic: "Psicologia e Profissão",
        difficulty: 1
    },
    {
        question: "O que diferencia psicólogo de um bom amigo?",
        answer: "Psicólogo usa conhecimento CIENTÍFICO, técnicas apropriadas, intervenção planejada, sigilo profissional e formação específica.",
        topic: "Psicologia e Profissão",
        difficulty: 2
    },
    {
        question: "O que são testes psicológicos?",
        answer: "Instrumentos científicos padronizados para avaliar personalidade, inteligência, atenção, memória, etc. Uso exclusivo de psicólogos.",
        topic: "Psicologia e Profissão",
        difficulty: 2
    },
    
    // INFLUÊNCIA DA MEDICINA
    {
        question: "Quando iniciou o primeiro curso de Psicologia no Brasil?",
        answer: "1953, na PUC-Rio, antes mesmo da regulamentação da profissão em 1962.",
        topic: "Influência da Medicina",
        difficulty: 1
    },
    {
        question: "Onde foram criados os primeiros laboratórios de Psicologia no Brasil?",
        answer: "Nos MANICÔMIOS (hospitais psiquiátricos), mostrando forte influência da medicina na origem da psicologia brasileira.",
        topic: "Influência da Medicina",
        difficulty: 1
    },
    {
        question: "Quais são os períodos da Psicologia no Brasil?",
        answer: "1) COLONIAL (1549-1890): jesuítas\n2) PRÉ-UNIVERSITÁRIO (1890-1938): laboratórios em manicômios\n3) UNIVERSITÁRIO (1938-1962): cursos\n4) PROFISSIONAL (1962-presente): regulamentação",
        topic: "Influência da Medicina",
        difficulty: 2
    },
    {
        question: "Quem foi Franco da Rocha?",
        answer: "Psiquiatra que fundou o Hospício de Juquery em São Paulo (1898), importante para desenvolvimento da psicologia no Brasil.",
        topic: "Influência da Medicina",
        difficulty: 2
    },
    {
        question: "O que foi a Liga Brasileira de Higiene Mental?",
        answer: "Fundada em 1923 por Gustavo Riedel para modernizar o atendimento psiquiátrico no Brasil.",
        topic: "Influência da Medicina",
        difficulty: 2
    },
    
    // SENSO COMUM VS CIÊNCIA
    {
        question: "O que é senso comum?",
        answer: "Conhecimento intuitivo, superficial e não sistemático usado no cotidiano. Baseado em experiências pessoais e tradição.",
        topic: "Senso Comum vs Ciência",
        difficulty: 1
    },
    {
        question: "O que diferencia ciência de senso comum?",
        answer: "CIÊNCIA: sistemática, controlada, verificável, baseada em evidências\nSENSO COMUM: intuitivo, assistemático, não verificável",
        topic: "Senso Comum vs Ciência",
        difficulty: 1
    },
    {
        question: "Quais são as formas de conhecimento humano?",
        answer: "1) Senso comum\n2) Ciência\n3) Filosofia\n4) Religião\n5) Arte",
        topic: "Senso Comum vs Ciência",
        difficulty: 1
    },
    {
        question: "O que é subjetividade?",
        answer: "Síntese singular de cada pessoa, construída através de experiências sociais e culturais ao longo do desenvolvimento.",
        topic: "Senso Comum vs Ciência",
        difficulty: 1
    },
    {
        question: "Qual o objeto de estudo específico da Psicologia?",
        answer: "A SUBJETIVIDADE humana - como cada pessoa constrói sua experiência única do mundo.",
        topic: "Senso Comum vs Ciência",
        difficulty: 1
    },
    {
        question: "Por que a Psicologia é considerada uma 'soft science'?",
        answer: "Pela dificuldade de formular leis universais para o comportamento humano, que é complexo e influenciado por múltiplos fatores.",
        topic: "Senso Comum vs Ciência",
        difficulty: 2
    },
    {
        question: "Como a Psicologia se tornou ciência?",
        answer: "Definindo objeto de estudo, delimitando campo, formulando métodos de investigação e desenvolvendo teorias consistentes.",
        topic: "Senso Comum vs Ciência",
        difficulty: 2
    }
];


