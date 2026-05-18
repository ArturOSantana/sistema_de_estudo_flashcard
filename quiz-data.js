// Banco de Questões para Simulados
// Organizado por Disciplina > Tema > Array de Questões

const quizQuestionsData = {
    // ============================================
    // DISCIPLINA: ANATOMIA
    // ============================================
    "Anatomia": {
        "Sistema Esquelético": [
            {
                question: "Quantos ossos compõem o esqueleto humano adulto?",
                options: [
                    { text: "206 ossos", correct: true },
                    { text: "208 ossos", correct: false },
                    { text: "210 ossos", correct: false },
                    { text: "200 ossos", correct: false }
                ],
                topic: "Sistema Esquelético",
                discipline: "Anatomia",
                difficulty: 1
            },
            {
                question: "Como se divide o esqueleto humano?",
                options: [
                    { text: "Esqueleto axial (80 ossos) e apendicular (126 ossos)", correct: true },
                    { text: "Esqueleto superior e inferior", correct: false },
                    { text: "Esqueleto interno e externo", correct: false },
                    { text: "Esqueleto central e periférico", correct: false }
                ],
                topic: "Sistema Esquelético",
                discipline: "Anatomia",
                difficulty: 1
            },
            {
                question: "Qual é a principal função do periósteo?",
                options: [
                    { text: "Contém nervos, vasos sanguíneos e osteoblastos para manutenção óssea", correct: true },
                    { text: "Produzir células sanguíneas", correct: false },
                    { text: "Armazenar gordura", correct: false },
                    { text: "Proteger a medula óssea", correct: false }
                ],
                topic: "Sistema Esquelético",
                discipline: "Anatomia",
                difficulty: 2
            },
            {
                question: "Quais são as células responsáveis pela reabsorção óssea?",
                options: [
                    { text: "Osteoclastos", correct: true },
                    { text: "Osteoblastos", correct: false },
                    { text: "Osteócitos", correct: false },
                    { text: "Condrócitos", correct: false }
                ],
                topic: "Sistema Esquelético",
                discipline: "Anatomia",
                difficulty: 2
            },
            {
                question: "Quantos ossos compõem o neurocrânio?",
                options: [
                    { text: "8 ossos", correct: true },
                    { text: "14 ossos", correct: false },
                    { text: "22 ossos", correct: false },
                    { text: "6 ossos", correct: false }
                ],
                topic: "Sistema Esquelético",
                discipline: "Anatomia",
                difficulty: 3
            }
        ],
        
        "Sistema Muscular": [
            {
                question: "Quais são os três tipos principais de músculos?",
                options: [
                    { text: "Esquelético, cardíaco e liso", correct: true },
                    { text: "Voluntário, involuntário e misto", correct: false },
                    { text: "Estriado, não estriado e intermediário", correct: false },
                    { text: "Forte, médio e fraco", correct: false }
                ],
                topic: "Sistema Muscular",
                discipline: "Anatomia",
                difficulty: 1
            },
            {
                question: "O que é hipertrofia muscular?",
                options: [
                    { text: "Aumento do volume das células musculares", correct: true },
                    { text: "Diminuição do volume das células musculares", correct: false },
                    { text: "Morte das células musculares", correct: false },
                    { text: "Regeneração das células musculares", correct: false }
                ],
                topic: "Sistema Muscular",
                discipline: "Anatomia",
                difficulty: 1
            },
            {
                question: "Qual a função do tendão?",
                options: [
                    { text: "Fixar o músculo ao osso", correct: true },
                    { text: "Produzir a contração muscular", correct: false },
                    { text: "Armazenar energia", correct: false },
                    { text: "Proteger o músculo", correct: false }
                ],
                topic: "Sistema Muscular",
                discipline: "Anatomia",
                difficulty: 2
            },
            {
                question: "O que é um músculo agonista?",
                options: [
                    { text: "Músculo que realiza a ação principal", correct: true },
                    { text: "Músculo que se opõe ao movimento", correct: false },
                    { text: "Músculo que auxilia o movimento", correct: false },
                    { text: "Músculo que estabiliza a articulação", correct: false }
                ],
                topic: "Sistema Muscular",
                discipline: "Anatomia",
                difficulty: 2
            },
            {
                question: "Qual característica diferencia o músculo cardíaco?",
                options: [
                    { text: "Células ramificadas unidas por discos intercalares", correct: true },
                    { text: "Células alongadas e multinucleadas", correct: false },
                    { text: "Células fusiformes com núcleo central", correct: false },
                    { text: "Células sem núcleo", correct: false }
                ],
                topic: "Sistema Muscular",
                discipline: "Anatomia",
                difficulty: 3
            }
        ],
        
        "Sistema Tegumentar": [
            {
                question: "Qual é o maior órgão do corpo humano?",
                options: [
                    { text: "A pele", correct: true },
                    { text: "O fígado", correct: false },
                    { text: "O intestino", correct: false },
                    { text: "Os pulmões", correct: false }
                ],
                topic: "Sistema Tegumentar",
                discipline: "Anatomia",
                difficulty: 1
            },
            {
                question: "Quais são as três camadas principais da pele?",
                options: [
                    { text: "Epiderme, derme e hipoderme", correct: true },
                    { text: "Epiderme, derme e músculo", correct: false },
                    { text: "Córnea, basal e derme", correct: false },
                    { text: "Superior, média e profunda", correct: false }
                ],
                topic: "Sistema Tegumentar",
                discipline: "Anatomia",
                difficulty: 1
            },
            {
                question: "Quantas camadas possui a epiderme?",
                options: [
                    { text: "5 camadas", correct: true },
                    { text: "3 camadas", correct: false },
                    { text: "4 camadas", correct: false },
                    { text: "2 camadas", correct: false }
                ],
                topic: "Sistema Tegumentar",
                discipline: "Anatomia",
                difficulty: 2
            },
            {
                question: "Qual camada da epiderme é responsável pela renovação celular?",
                options: [
                    { text: "Camada basal/germinativa", correct: true },
                    { text: "Camada córnea", correct: false },
                    { text: "Camada granulosa", correct: false },
                    { text: "Camada lúcida", correct: false }
                ],
                topic: "Sistema Tegumentar",
                discipline: "Anatomia",
                difficulty: 2
            },
            {
                question: "Quanto tempo demora a renovação celular da epiderme?",
                options: [
                    { text: "30 a 45 dias", correct: true },
                    { text: "7 a 10 dias", correct: false },
                    { text: "60 a 90 dias", correct: false },
                    { text: "15 a 20 dias", correct: false }
                ],
                topic: "Sistema Tegumentar",
                discipline: "Anatomia",
                difficulty: 3
            }
        ]
    },
    
    // ============================================
    // DISCIPLINA: PSICOLOGIA
    // ============================================
    "Psicologia": {
        "Sensação e Percepção": [
            {
                question: "Qual a diferença entre sensação e percepção?",
                options: [
                    { text: "Sensação é captação de estímulos, percepção é interpretação", correct: true },
                    { text: "São sinônimos", correct: false },
                    { text: "Sensação é consciente, percepção é inconsciente", correct: false },
                    { text: "Sensação é mental, percepção é física", correct: false }
                ],
                topic: "Sensação e Percepção",
                discipline: "Psicologia",
                difficulty: 1
            },
            {
                question: "Quantos sentidos possui o ser humano?",
                options: [
                    { text: "7 sentidos", correct: true },
                    { text: "5 sentidos", correct: false },
                    { text: "6 sentidos", correct: false },
                    { text: "8 sentidos", correct: false }
                ],
                topic: "Sensação e Percepção",
                discipline: "Psicologia",
                difficulty: 1
            },
            {
                question: "O que é o sistema vestibular?",
                options: [
                    { text: "Sistema do ouvido interno responsável pelo equilíbrio", correct: true },
                    { text: "Sistema responsável pela visão", correct: false },
                    { text: "Sistema responsável pelo tato", correct: false },
                    { text: "Sistema responsável pela audição", correct: false }
                ],
                topic: "Sensação e Percepção",
                discipline: "Psicologia",
                difficulty: 2
            },
            {
                question: "O que é adaptação sensorial?",
                options: [
                    { text: "Diminuição da resposta a estímulos contínuos", correct: true },
                    { text: "Aumento da sensibilidade com o tempo", correct: false },
                    { text: "Perda permanente de um sentido", correct: false },
                    { text: "Desenvolvimento de novos sentidos", correct: false }
                ],
                topic: "Sensação e Percepção",
                discipline: "Psicologia",
                difficulty: 2
            },
            {
                question: "O que é prosopagnosia?",
                options: [
                    { text: "Incapacidade de reconhecer rostos", correct: true },
                    { text: "Incapacidade de reconhecer sons", correct: false },
                    { text: "Incapacidade de reconhecer cores", correct: false },
                    { text: "Incapacidade de reconhecer objetos", correct: false }
                ],
                topic: "Sensação e Percepção",
                discipline: "Psicologia",
                difficulty: 3
            }
        ]
    }
};

// Função auxiliar para obter todas as questões de uma disciplina
function getQuestionsByDiscipline(discipline) {
    const topics = quizQuestionsData[discipline];
    if (!topics) return [];
    
    const allQuestions = [];
    Object.keys(topics).forEach(topic => {
        allQuestions.push(...topics[topic]);
    });
    return allQuestions;
}

// Função auxiliar para obter questões de temas específicos
function getQuestionsByTopics(discipline, selectedTopics) {
    const topics = quizQuestionsData[discipline];
    if (!topics) return [];
    
    const allQuestions = [];
    selectedTopics.forEach(topic => {
        if (topics[topic]) {
            allQuestions.push(...topics[topic]);
        }
    });
    return allQuestions;
}

// Função auxiliar para obter questões por dificuldade
function getQuestionsByDifficulty(questions, difficulty) {
    if (difficulty === 'all') return questions;
    return questions.filter(q => q.difficulty === parseInt(difficulty));
}

