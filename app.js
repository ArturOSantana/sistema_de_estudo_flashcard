// Estado da aplicação
let userName = localStorage.getItem('userName') || '';
let currentMode = null; // 'flashcard' ou 'quiz'
let currentTopic = null;
let currentCards = [];
let currentIndex = 0;
let isFlipped = false;
let selectedDifficulty = 'all';
let cardHistory = []; // Histórico de respostas para cada card
let statistics = {
    know: 0,
    study: 0,
    dontKnow: 0
};

// Estado do Quiz
let quizQuestions = [];
let currentQuestionIndex = 0;
let quizAnswers = [];
let quizStartTime = null;
let quizTopic = null;

// Elementos DOM - Geral
const modeSelection = document.getElementById('modeSelection');
const topicSelection = document.getElementById('topicSelection');
const progressContainer = document.querySelector('.progress-container');
const flashcardContainer = document.getElementById('flashcardContainer');
const flashcard = document.getElementById('flashcard');
const cardQuestion = document.getElementById('cardQuestion');
const cardAnswer = document.getElementById('cardAnswer');
const cardTopic = document.getElementById('cardTopic');
const cardTopicBack = document.getElementById('cardTopicBack');
const progressFill = document.getElementById('progressFill');
const currentCardSpan = document.getElementById('currentCard');
const totalCardsSpan = document.getElementById('totalCards');
const statisticsDiv = document.getElementById('statistics');
const knowCount = document.getElementById('knowCount');
const studyCount = document.getElementById('studyCount');
const dontKnowCount = document.getElementById('dontKnowCount');
const reportModal = document.getElementById('reportModal');
const reportContent = document.getElementById('reportContent');

// Botões
const topicButtons = document.querySelectorAll('.topic-btn');
const filterButtons = document.querySelectorAll('.filter-btn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const shuffleBtn = document.getElementById('shuffleBtn');
const knowBtn = document.getElementById('knowBtn');
const studyBtn = document.getElementById('studyBtn');
const dontKnowBtn = document.getElementById('dontKnowBtn');
const backBtn = document.getElementById('backBtn');
const reportBtn = document.getElementById('reportBtn');
const closeModal = document.getElementById('closeModal');

// Elementos DOM - Quiz
const quizTopicSelection = document.getElementById('quizTopicSelection');
const quizContainer = document.getElementById('quizContainer');
const quizTopicTitle = document.getElementById('quizTopicTitle');
const currentQuestionSpan = document.getElementById('currentQuestion');
const totalQuestionsSpan = document.getElementById('totalQuestions');
const questionText = document.getElementById('questionText');
const quizOptions = document.getElementById('quizOptions');
const quizPrevBtn = document.getElementById('quizPrevBtn');
const quizNextBtn = document.getElementById('quizNextBtn');
const quizBackBtn = document.getElementById('quizBackBtn');
const quizTopicBackBtn = document.getElementById('quizTopicBackBtn');

// Elementos DOM - Histórico
const viewHistoryBtn = document.getElementById('viewHistoryBtn');
const historyModal = document.getElementById('historyModal');
const historyContent = document.getElementById('historyContent');
const closeHistoryModal = document.getElementById('closeHistoryModal');

// Event Listeners - Seleção de Modo
document.querySelectorAll('.mode-btn').forEach(button => {
    button.addEventListener('click', () => {
        const mode = button.dataset.mode;
        selectMode(mode);
    });
});

viewHistoryBtn.addEventListener('click', showHistory);
closeHistoryModal.addEventListener('click', () => {
    historyModal.style.display = 'none';
});

// Event Listeners - Quiz
document.querySelectorAll('[data-quiz-topic]').forEach(button => {
    button.addEventListener('click', () => {
        const topic = button.dataset.quizTopic;
        startQuiz(topic);
    });
});

quizPrevBtn.addEventListener('click', showPreviousQuestion);
quizNextBtn.addEventListener('click', showNextQuestion);
quizBackBtn.addEventListener('click', () => {
    if (confirm('Deseja sair do simulado? Seu progresso será perdido.')) {
        backToModeSelection();
    }
});
quizTopicBackBtn.addEventListener('click', () => {
    quizTopicSelection.style.display = 'none';
    quizDisciplineSelection.style.display = 'block';
    selectedTopics = [];
    currentDiscipline = null;
});

// Elementos DOM adicionais para novo sistema
const quizDisciplineSelection = document.getElementById('quizDisciplineSelection');
const disciplineBackBtn = document.getElementById('disciplineBackBtn');
const quizTopicsContainer = document.getElementById('quizTopicsContainer');
const startQuizBtn = document.getElementById('startQuizBtn');
const quizDisciplineTitle = document.getElementById('quizDisciplineTitle');

// Estado do novo sistema de quiz
let currentDiscipline = null;
let selectedTopics = [];
let selectedQuizDifficulty = 'all';

// Event Listeners - Seleção de Disciplina
document.querySelectorAll('[data-discipline]').forEach(button => {
    button.addEventListener('click', () => {
        const discipline = button.dataset.discipline;
        selectDiscipline(discipline);
    });
});

disciplineBackBtn.addEventListener('click', () => {
    quizDisciplineSelection.style.display = 'none';
    modeSelection.style.display = 'block';
    currentDiscipline = null;
});

// Event Listeners - Filtro de dificuldade do quiz
document.querySelectorAll('[data-quiz-difficulty]').forEach(button => {
    button.addEventListener('click', () => {
        document.querySelectorAll('[data-quiz-difficulty]').forEach(btn =>
            btn.classList.remove('active')
        );
        button.classList.add('active');
        selectedQuizDifficulty = button.dataset.quizDifficulty;
        updateQuestionsCounter();
    });
});

// Event Listener - Iniciar Quiz
startQuizBtn.addEventListener('click', () => {
    if (selectedTopics.length > 0) {
        startQuizWithTopics();
    }
});

// Event Listeners - Seleção Rápida de Temas
const selectAllTopicsBtn = document.getElementById('selectAllTopicsBtn');
const deselectAllTopicsBtn = document.getElementById('deselectAllTopicsBtn');
const questionsCounter = document.getElementById('availableQuestionsCount');

selectAllTopicsBtn.addEventListener('click', () => {
    const checkboxes = document.querySelectorAll('#quizTopicsContainer input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        if (!checkbox.checked) {
            checkbox.checked = true;
            selectedTopics.push(checkbox.value);
        }
    });
    updateStartQuizButton();
    updateQuestionsCounter();
});

deselectAllTopicsBtn.addEventListener('click', () => {
    const checkboxes = document.querySelectorAll('#quizTopicsContainer input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        checkbox.checked = false;
    });
    selectedTopics = [];
    updateStartQuizButton();
    updateQuestionsCounter();
});

// Função para selecionar disciplina
function selectDiscipline(discipline) {
    currentDiscipline = discipline;
    selectedTopics = [];
    
    // Esconder seleção de disciplina
    quizDisciplineSelection.style.display = 'none';
    
    // Mostrar seleção de temas
    quizTopicSelection.style.display = 'block';
    quizDisciplineTitle.textContent = `Disciplina: ${discipline}`;
    
    // Carregar temas da disciplina
    loadTopicsForDiscipline(discipline);
}

// Função para carregar temas de uma disciplina
function loadTopicsForDiscipline(discipline) {
    const topics = getAllTopicsForDiscipline(discipline);
    quizTopicsContainer.innerHTML = '';
    
    topics.forEach(topic => {
        const topicDiv = document.createElement('div');
        topicDiv.className = 'topic-checkbox-item';
        
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.id = `topic-${topic}`;
        checkbox.value = topic;
        checkbox.addEventListener('change', (e) => {
            if (e.target.checked) {
                selectedTopics.push(topic);
            } else {
                selectedTopics = selectedTopics.filter(t => t !== topic);
            }
            updateStartQuizButton();
            updateQuestionsCounter();
        });
        
        const label = document.createElement('label');
        label.htmlFor = `topic-${topic}`;
        label.textContent = topic;
        
        topicDiv.appendChild(checkbox);
        topicDiv.appendChild(label);
        quizTopicsContainer.appendChild(topicDiv);
    });
    
    updateQuestionsCounter();
}

// Função para atualizar contador de questões disponíveis
function updateQuestionsCounter() {
    if (selectedTopics.length === 0) {
        questionsCounter.textContent = '0';
        return;
    }
    
    let allQuestions = getQuestionsByTopics(currentDiscipline, selectedTopics);
    
    if (selectedQuizDifficulty !== 'all') {
        allQuestions = getQuestionsByDifficulty(allQuestions, selectedQuizDifficulty);
    }
    
    questionsCounter.textContent = allQuestions.length;
}

// Função para atualizar botão de iniciar quiz
function updateStartQuizButton() {
    startQuizBtn.disabled = selectedTopics.length === 0;
    if (selectedTopics.length > 0) {
        startQuizBtn.textContent = `Iniciar Simulado (${selectedTopics.length} ${selectedTopics.length === 1 ? 'tema' : 'temas'})`;
    } else {
        startQuizBtn.textContent = 'Selecione pelo menos um tema';
    }
}

// Função para iniciar quiz com múltiplos temas
function startQuizWithTopics() {
    quizStartTime = new Date();
    
    // Obter questões dos temas selecionados
    let allQuestions = getQuestionsByTopics(currentDiscipline, selectedTopics);
    
    // Filtrar por dificuldade se necessário
    if (selectedQuizDifficulty !== 'all') {
        allQuestions = getQuestionsByDifficulty(allQuestions, selectedQuizDifficulty);
    }
    
    // Verificar se há questões suficientes
    if (allQuestions.length === 0) {
        alert('Não há questões disponíveis para os temas e dificuldade selecionados.');
        return;
    }
    
    // Embaralhar e selecionar 20 questões
    quizQuestions = shuffleArray([...allQuestions]).slice(0, Math.min(QUESTIONS_PER_QUIZ, allQuestions.length));
    
    // Embaralhar as opções de cada questão
    quizQuestions = quizQuestions.map(q => ({
        ...q,
        options: shuffleArray([...q.options])
    }));
    
    currentQuestionIndex = 0;
    quizAnswers = new Array(quizQuestions.length).fill(null);
    
    // Mostrar container do quiz
    quizTopicSelection.style.display = 'none';
    quizContainer.style.display = 'block';
    
    // Atualizar título
    quizTopicTitle.textContent = `Simulado: ${currentDiscipline}`;
    totalQuestionsSpan.textContent = quizQuestions.length;
    
    // Mostrar primeira questão
    showQuestion();
}

// Event Listeners para filtros de dificuldade
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        selectedDifficulty = button.dataset.difficulty;
    });
});

// Event Listeners para seleção de tópico
topicButtons.forEach(button => {
    button.addEventListener('click', () => {
        const topic = button.dataset.topic;
        selectTopic(topic);
    });
});

// Event Listeners para navegação
prevBtn.addEventListener('click', showPreviousCard);


// Função para gerar relatório geral de todos os tópicos
function showGeneralReport() {
    const allHistory = JSON.parse(localStorage.getItem('allCardHistory') || '[]');
    
    if (allHistory.length === 0) {
        alert('Você ainda não estudou nenhum card. Comece estudando um tópico!');
        return;
    }
    
    // Agrupar por tópico
    const byTopic = {};
    allHistory.forEach(card => {
        if (!byTopic[card.topic]) {
            byTopic[card.topic] = { know: 0, study: 0, dontKnow: 0, total: 0 };
        }
        const lastResponse = card.responses[card.responses.length - 1];
        if (lastResponse === 'know') byTopic[card.topic].know++;
        else if (lastResponse === 'study') byTopic[card.topic].study++;
        else if (lastResponse === 'dontKnow') byTopic[card.topic].dontKnow++;
        byTopic[card.topic].total++;
    });
    
    // Calcular totais gerais
    const totalKnow = Object.values(byTopic).reduce((sum, t) => sum + t.know, 0);
    const totalStudy = Object.values(byTopic).reduce((sum, t) => sum + t.study, 0);
    const totalDontKnow = Object.values(byTopic).reduce((sum, t) => sum + t.dontKnow, 0);
    const grandTotal = totalKnow + totalStudy + totalDontKnow;
    const overallPercentage = Math.round((totalKnow / grandTotal) * 100);
    
    let html = `
        <div class="report-section">
            <h3>RELATÓRIO GERAL DE ESTUDOS</h3>
            <div class="report-item">
                <span class="report-item-label">Estudante:</span>
                <span class="report-item-value">${userName || 'Não informado'}</span>
            </div>
            <div class="report-item">
                <span class="report-item-label">Data:</span>
                <span class="report-item-value">${new Date().toLocaleString('pt-BR')}</span>
            </div>
            <div class="report-item">
                <span class="report-item-label">Total de Cards Estudados:</span>
                <span class="report-item-value">${grandTotal}</span>
            </div>
            <div class="report-item">
                <span class="report-item-label">Aproveitamento Geral:</span>
                <span class="report-item-value" style="color: ${overallPercentage >= 70 ? 'var(--secondary-color)' : overallPercentage >= 50 ? 'var(--warning-color)' : 'var(--danger-color)'}">
                    ${overallPercentage}%
                </span>
            </div>
        </div>
        
        <div class="report-section">
            <h3>RESUMO POR TÓPICO</h3>
            ${Object.entries(byTopic).map(([topic, stats]) => {
                const percentage = Math.round((stats.know / stats.total) * 100);
                return `
                    <div style="margin-bottom: 20px; padding: 15px; background: #f8f9fa; border-radius: 10px;">
                        <h4 style="margin: 0 0 10px 0; color: #2e7d32;">${topic}</h4>
                        <div class="report-item">
                            <span class="report-item-label">Cards Estudados:</span>
                            <span class="report-item-value">${stats.total}</span>
                        </div>
                        <div class="report-item">
                            <span class="report-item-label">Aproveitamento:</span>
                            <span class="report-item-value" style="color: ${percentage >= 70 ? 'var(--secondary-color)' : percentage >= 50 ? 'var(--warning-color)' : 'var(--danger-color)'}">
                                ${percentage}%
                            </span>
                        </div>
                        <div style="display: flex; gap: 10px; margin-top: 10px;">
                            <span style="color: var(--secondary-color);">Sei: ${stats.know}</span>
                            <span style="color: var(--warning-color);">Revisar: ${stats.study}</span>
                            <span style="color: var(--danger-color);">Não Sei: ${stats.dontKnow}</span>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
        
        <div class="report-section">
            <h3>ESTATÍSTICAS GERAIS</h3>
            <div class="report-chart">
                <div class="chart-bar">
                    <span class="chart-label">Sei</span>
                    <div class="chart-bar-container">
                        <div class="chart-bar-fill know" style="width: ${(totalKnow/grandTotal)*100}%">
                            ${totalKnow}
                        </div>
                    </div>
                </div>
                <div class="chart-bar">
                    <span class="chart-label">Revisar</span>
                    <div class="chart-bar-container">
                        <div class="chart-bar-fill study" style="width: ${(totalStudy/grandTotal)*100}%">
                            ${totalStudy}
                        </div>
                    </div>
                </div>
                <div class="chart-bar">
                    <span class="chart-label">Não Sei</span>
                    <div class="chart-bar-container">
                        <div class="chart-bar-fill dont-know" style="width: ${(totalDontKnow/grandTotal)*100}%">
                            ${totalDontKnow}
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="report-section">
            <h3>RECOMENDAÇÕES</h3>
            <div style="background: #f8f9fa; padding: 15px; border-radius: 10px;">
                ${overallPercentage >= 80 ? 
                    `<p><strong>EXCELENTE, ${userName}!</strong> Você está dominando o conteúdo em todos os tópicos. Continue praticando!</p>` :
                    overallPercentage >= 60 ?
                    '<p><strong>BOM TRABALHO!</strong> Revise os tópicos com menor aproveitamento e continue estudando.</p>' :
                    '<p><strong>CONTINUE PRATICANDO!</strong> Foque nos tópicos com mais dificuldade e revise com frequência.</p>'
                }
            </div>
        </div>
        
        <div style="margin-top: 20px; padding: 15px; background: #fff3cd; border-radius: 8px; border-left: 4px solid #f57c00;">
            <p style="margin: 0 0 10px 0; font-weight: bold; color: #856404;">Dica para tirar print no celular:</p>
            <p style="margin: 0 0 15px 0; color: #856404; font-size: 14px;">Role a tela para ver todo o relatório, depois tire um print (screenshot) da tela para salvar o relatório completo.</p>
            <button onclick="exportReport()" style="width: 100%; padding: 12px; background: #2e7d32; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: bold; font-size: 16px;">
                Exportar Relatório (TXT)
            </button>
        </div>
    `;
    
    reportContent.innerHTML = html;
    reportModal.style.display = 'flex';
}

// Salvar histórico geral ao marcar card
function saveToGeneralHistory(card, response) {
    const allHistory = JSON.parse(localStorage.getItem('allCardHistory') || '[]');
    const existingIndex = allHistory.findIndex(h => h.question === card.question && h.topic === card.topic);
    
    if (existingIndex >= 0) {
        allHistory[existingIndex].responses.push(response);
    } else {
        allHistory.push({
            question: card.question,
            topic: card.topic,
            difficulty: card.difficulty,
            responses: [response]
        });
    }
    
    localStorage.setItem('allCardHistory', JSON.stringify(allHistory));
}

// ============================================
// FUNÇÕES DO MODO QUIZ
// ============================================

function selectMode(mode) {
    currentMode = mode;
    modeSelection.style.display = 'none';
    
    if (mode === 'flashcard') {
        topicSelection.style.display = 'block';
        progressContainer.style.display = 'block';
    } else if (mode === 'quiz') {
        quizDisciplineSelection.style.display = 'block';
    }
}

function backToModeSelection() {
    // Esconder todos os containers
    topicSelection.style.display = 'none';
    flashcardContainer.style.display = 'none';
    statisticsDiv.style.display = 'none';
    quizDisciplineSelection.style.display = 'none';
    quizTopicSelection.style.display = 'none';
    quizContainer.style.display = 'none';
    progressContainer.style.display = 'none';
    
    // Mostrar seleção de modo
    modeSelection.style.display = 'block';
    
    // Resetar estados
    currentMode = null;
    currentTopic = null;
    currentCards = [];
    currentIndex = 0;
    currentDiscipline = null;
    selectedTopics = [];
    quizQuestions = [];
    currentQuestionIndex = 0;
    quizAnswers = [];
    resetStatistics();
}

function startQuiz(topic) {
    quizTopic = topic;
    quizStartTime = new Date();
    
    // Filtrar questões por tópico do banco de questões dedicado
    let allQuestions = topic === 'Geral'
        ? quizQuestionsData
        : quizQuestionsData.filter(q => q.topic === topic);
    
    // Embaralhar e selecionar 10 questões
    quizQuestions = shuffleArray([...allQuestions]).slice(0, Math.min(10, allQuestions.length));
    
    // Embaralhar as opções de cada questão
    quizQuestions = quizQuestions.map(q => ({
        ...q,
        options: shuffleArray([...q.options])
    }));
    
    currentQuestionIndex = 0;
    quizAnswers = new Array(quizQuestions.length).fill(null);
    
    // Mostrar container do quiz
    quizTopicSelection.style.display = 'none';
    quizContainer.style.display = 'block';
    
    // Atualizar título
    quizTopicTitle.textContent = `Simulado: ${topic}`;
    totalQuestionsSpan.textContent = quizQuestions.length;
    
    // Mostrar primeira questão
    showQuestion();
}

function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

function showQuestion() {
    const question = quizQuestions[currentQuestionIndex];
    
    // Atualizar contador
    currentQuestionSpan.textContent = currentQuestionIndex + 1;
    
    // Atualizar pergunta
    questionText.textContent = question.question;
    
    // Criar opções
    quizOptions.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'quiz-option';
        optionDiv.dataset.letter = letters[index];
        optionDiv.dataset.index = index;
        optionDiv.textContent = option.text;
        
        // Marcar se já foi respondida
        if (quizAnswers[currentQuestionIndex] === index) {
            optionDiv.classList.add('selected');
        }
        
        optionDiv.addEventListener('click', () => selectOption(index));
        quizOptions.appendChild(optionDiv);
    });
    
    // Atualizar botões de navegação
    quizPrevBtn.disabled = currentQuestionIndex === 0;
    
    if (currentQuestionIndex === quizQuestions.length - 1) {
        quizNextBtn.textContent = 'Finalizar';
        quizNextBtn.classList.add('primary');
    } else {
        quizNextBtn.textContent = 'Próxima';
    }
}

function selectOption(index) {
    // Salvar resposta
    quizAnswers[currentQuestionIndex] = index;
    
    // Atualizar visual
    document.querySelectorAll('.quiz-option').forEach((opt, i) => {
        opt.classList.toggle('selected', i === index);
    });
}

function showPreviousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        showQuestion();
    }
}

function showNextQuestion() {
    if (currentQuestionIndex < quizQuestions.length - 1) {
        currentQuestionIndex++;
        showQuestion();
    } else {
        // Finalizar quiz
        finishQuiz();
    }
}

function finishQuiz() {
    const endTime = new Date();
    const duration = Math.round((endTime - quizStartTime) / 1000); // em segundos
    
    // Calcular resultados gerais
    let correct = 0;
    let incorrect = 0;
    let skipped = 0;
    
    // Calcular resultados por tema
    const resultsByTopic = {};
    
    quizQuestions.forEach((q, i) => {
        const answer = quizAnswers[i];
        const topic = q.topic;
        
        // Inicializar estatísticas do tema se necessário
        if (!resultsByTopic[topic]) {
            resultsByTopic[topic] = { correct: 0, incorrect: 0, skipped: 0, total: 0 };
        }
        
        resultsByTopic[topic].total++;
        
        if (answer === null) {
            skipped++;
            resultsByTopic[topic].skipped++;
        } else if (q.options[answer].correct) {
            correct++;
            resultsByTopic[topic].correct++;
        } else {
            incorrect++;
            resultsByTopic[topic].incorrect++;
        }
    });
    
    const score = Math.round((correct / quizQuestions.length) * 100);
    
    // Salvar no histórico
    saveQuizAttempt({
        discipline: currentDiscipline,
        topics: selectedTopics,
        date: endTime.toISOString(),
        score: score,
        correct: correct,
        incorrect: incorrect,
        skipped: skipped,
        total: quizQuestions.length,
        duration: duration,
        resultsByTopic: resultsByTopic,
        difficulty: selectedQuizDifficulty
    });
    
    // Mostrar resultados
    showQuizResults(score, correct, incorrect, skipped, duration, resultsByTopic);
}

function saveQuizAttempt(attempt) {
    const history = JSON.parse(localStorage.getItem('quizHistory') || '[]');
    history.push(attempt);
    localStorage.setItem('quizHistory', JSON.stringify(history));
}

function showQuizResults(score, correct, incorrect, skipped, duration, resultsByTopic) {
    const minutes = Math.floor(duration / 60);
    const seconds = duration % 60;
    
    let performance = '';
    let performanceColor = '';
    if (score >= 80) {
        performance = 'Excelente';
        performanceColor = '#2e7d32';
    } else if (score >= 60) {
        performance = 'Bom';
        performanceColor = '#f57c00';
    } else {
        performance = 'Precisa Melhorar';
        performanceColor = '#c62828';
    }
    
    // Gerar relatório por tema
    let topicReportHTML = '';
    if (resultsByTopic && Object.keys(resultsByTopic).length > 1) {
        topicReportHTML = `
            <div class="report-section" style="margin-top: 30px; padding: 20px; background: #f5f5f5; border-radius: 12px;">
                <h3 style="margin-top: 0; color: #2e7d32;">Desempenho por Tema</h3>
                ${Object.entries(resultsByTopic).map(([topic, stats]) => {
                    const topicScore = Math.round((stats.correct / stats.total) * 100);
                    const topicColor = topicScore >= 70 ? '#2e7d32' : topicScore >= 50 ? '#f57c00' : '#c62828';
                    return `
                        <div style="margin-bottom: 15px; padding: 15px; background: white; border-radius: 8px; border-left: 4px solid ${topicColor};">
                            <div style="font-weight: bold; margin-bottom: 8px;">${topic}</div>
                            <div style="display: flex; justify-content: space-between; font-size: 0.9rem;">
                                <span>Acertos: ${stats.correct}/${stats.total}</span>
                                <span style="color: ${topicColor}; font-weight: bold;">${topicScore}%</span>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    }
    
    const html = `
        <div class="quiz-results">
            <h2>Simulado Concluído</h2>
            <div style="margin-bottom: 15px;">
                <div style="font-size: 0.9rem; color: #666;">Disciplina: ${currentDiscipline}</div>
                <div style="font-size: 0.9rem; color: #666;">Temas: ${selectedTopics.join(', ')}</div>
            </div>
            <div class="quiz-score">${score}%</div>
            <div style="font-size: 1.2rem; color: ${performanceColor}; margin-bottom: 20px; font-weight: bold;">
                ${performance}
            </div>
            
            <div class="quiz-performance">
                <div class="performance-item">
                    <div class="performance-label">Corretas</div>
                    <div class="performance-value correct">${correct}</div>
                </div>
                <div class="performance-item">
                    <div class="performance-label">Incorretas</div>
                    <div class="performance-value incorrect">${incorrect}</div>
                </div>
                <div class="performance-item">
                    <div class="performance-label">Não Respondidas</div>
                    <div class="performance-value skipped">${skipped}</div>
                </div>
            </div>
            
            <div class="report-section">
                <div class="report-item">
                    <span class="report-item-label">Tempo Total:</span>
                    <span class="report-item-value">${minutes}min ${seconds}s</span>
                </div>
                <div class="report-item">
                    <span class="report-item-label">Data:</span>
                    <span class="report-item-value">${new Date().toLocaleString('pt-BR')}</span>
                </div>
            </div>
            
            ${topicReportHTML}
            
            <button onclick="backToModeSelection()" class="report-btn" style="margin-top: 20px;">
                Voltar ao Início
            </button>
        </div>
    `;
    
    quizContainer.innerHTML = html;
}

function showHistory() {
    const flashcardHistory = JSON.parse(localStorage.getItem('allCardHistory') || '[]');
    const quizHistory = JSON.parse(localStorage.getItem('quizHistory') || '[]');
    
    if (flashcardHistory.length === 0 && quizHistory.length === 0) {
        historyContent.innerHTML = `
            <div class="empty-history">
                <div class="empty-history-icon">📊</div>
                <p>Nenhuma tentativa registrada ainda.</p>
                <p style="font-size: 0.9rem; margin-top: 10px;">Comece estudando para ver seu histórico aqui!</p>
            </div>
        `;
    } else {
        let html = '<h3>Histórico de Simulados</h3>';
        
        if (quizHistory.length > 0) {
            html += `
                <table class="history-table">
                    <thead>
                        <tr>
                            <th>Data</th>
                            <th>Disciplina</th>
                            <th>Temas</th>
                            <th>Nota</th>
                            <th>Acertos</th>
                            <th>Tempo</th>
                        </tr>
                    </thead>
                    <tbody>
            `;
            
            // Ordenar por data (mais recente primeiro)
            const sortedQuiz = [...quizHistory].sort((a, b) =>
                new Date(b.date) - new Date(a.date)
            );
            
            sortedQuiz.forEach(attempt => {
                const date = new Date(attempt.date).toLocaleString('pt-BR', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                });
                
                const minutes = Math.floor(attempt.duration / 60);
                const seconds = attempt.duration % 60;
                
                let badgeClass = 'needs-improvement';
                if (attempt.score >= 80) badgeClass = 'excellent';
                else if (attempt.score >= 60) badgeClass = 'good';
                
                // Suporte para formato antigo (topic) e novo (discipline + topics)
                const discipline = attempt.discipline || 'Anatomia';
                const topics = attempt.topics ? attempt.topics.join(', ') : (attempt.topic || 'Geral');
                
                html += `
                    <tr>
                        <td>${date}</td>
                        <td>${discipline}</td>
                        <td style="max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${topics}">${topics}</td>
                        <td><span class="score-badge ${badgeClass}">${attempt.score}%</span></td>
                        <td>${attempt.correct}/${attempt.total}</td>
                        <td>${minutes}:${seconds.toString().padStart(2, '0')}</td>
                    </tr>
                `;
            });
            
            html += '</tbody></table>';
            
            // Estatísticas gerais
            const avgScore = Math.round(
                quizHistory.reduce((sum, a) => sum + a.score, 0) / quizHistory.length
            );
            const totalAttempts = quizHistory.length;
            
            html += `
                <div class="report-section" style="margin-top: 25px;">
                    <h3>Estatísticas Gerais</h3>
                    <div class="report-item">
                        <span class="report-item-label">Total de Tentativas:</span>
                        <span class="report-item-value">${totalAttempts}</span>
                    </div>
                    <div class="report-item">
                        <span class="report-item-label">Média Geral:</span>
                        <span class="report-item-value">${avgScore}%</span>
                    </div>
                </div>
            `;
        } else {
            html += '<p style="text-align: center; color: #999; padding: 20px;">Nenhum simulado realizado ainda.</p>';
        }
        
        historyContent.innerHTML = html;
    }
    
    historyModal.style.display = 'flex';
}

nextBtn.addEventListener('click', showNextCard);
shuffleBtn.addEventListener('click', shuffleCards);
backBtn.addEventListener('click', backToTopics);

// Event Listeners para ações
knowBtn.addEventListener('click', () => markCard('know'));
studyBtn.addEventListener('click', () => markCard('study'));
dontKnowBtn.addEventListener('click', () => markCard('dontKnow'));

// Event Listeners para relatório
reportBtn.addEventListener('click', showDetailedReport);
document.getElementById('exportBtn').addEventListener('click', exportReport);
closeModal.addEventListener('click', () => {
    reportModal.style.display = 'none';
});

// Fechar modal ao clicar fora
reportModal.addEventListener('click', (e) => {
    if (e.target === reportModal) {
        reportModal.style.display = 'none';
    }
});

// Event Listener para virar o card
flashcard.addEventListener('click', flipCard);

// Suporte para teclado
document.addEventListener('keydown', (e) => {
    if (flashcardContainer.style.display === 'none') return;
    
    // Fechar modal com ESC
    if (e.key === 'Escape' && reportModal.style.display !== 'none') {
        reportModal.style.display = 'none';
        return;
    }
    
    switch(e.key) {
        case 'ArrowLeft':
            showPreviousCard();
            break;
        case 'ArrowRight':
            showNextCard();
            break;
        case ' ':
            e.preventDefault();
            flipCard();
            break;
        case '1':
            markCard('know');
            break;
        case '2':
            markCard('study');
            break;
        case '3':
            markCard('dontKnow');
            break;
        case 'r':
        case 'R':
            showDetailedReport();
            break;
    }
});

// Funções principais
function selectTopic(topic) {
    currentTopic = topic;
    
    // Carregar cards do tópico - filtrar por topic do card
    let allCards = flashcardsData.filter(card => card.topic === topic);
    
    if (allCards.length === 0) {
        alert('Nenhum flashcard encontrado para este tópico.');
        return;
    }
    
    // Filtrar por dificuldade
    if (selectedDifficulty === 'all') {
        currentCards = allCards;
    } else {
        currentCards = allCards.filter(card => card.difficulty === parseInt(selectedDifficulty));
    }
    
    if (currentCards.length === 0) {
        alert('Nenhum flashcard encontrado com este filtro. Tente outro nível de dificuldade.');
        return;
    }
    
    // Resetar estado
    currentIndex = 0;
    isFlipped = false;
    cardHistory = currentCards.map(card => ({
        question: card.question,
        topic: card.topic,
        difficulty: card.difficulty,
        responses: []
    }));
    resetStatistics();
    
    // Mostrar container de flashcards
    topicSelection.style.display = 'none';
    flashcardContainer.style.display = 'block';
    statisticsDiv.style.display = 'block';
    
    // Mostrar primeiro card
    showCard();
    updateProgress();
}

function showCard() {
    if (currentCards.length === 0) return;
    
    const card = currentCards[currentIndex];
    
    // Resetar flip
    if (isFlipped) {
        flashcard.classList.remove('flipped');
        isFlipped = false;
    }
    
    // Atualizar conteúdo
    cardQuestion.innerHTML = `${card.question} ${getDifficultyBadge(card.difficulty)}`;
    cardAnswer.textContent = card.answer;
    cardTopic.textContent = card.topic;
    cardTopicBack.textContent = card.topic;
    
    // Atualizar botões de navegação
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === currentCards.length - 1;
    
    // Atualizar progresso
    updateProgress();
    
    // Animação suave
    flashcard.style.animation = 'fadeIn 0.3s ease';
}

function getDifficultyBadge(difficulty) {
    const badges = {
        1: '<span class="difficulty-badge basic">Básico</span>',
        2: '<span class="difficulty-badge intermediate">Intermediário</span>',
        3: '<span class="difficulty-badge advanced">Avançado</span>'
    };
    return badges[difficulty] || '';
}

function flipCard() {
    isFlipped = !isFlipped;
    flashcard.classList.toggle('flipped');
}

function showPreviousCard() {
    if (currentIndex > 0) {
        currentIndex--;
        showCard();
    }
}

function showNextCard() {
    if (currentIndex < currentCards.length - 1) {
        currentIndex++;
        showCard();
    }
}

function shuffleCards() {
    // Algoritmo Fisher-Yates para embaralhar
    for (let i = currentCards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [currentCards[i], currentCards[j]] = [currentCards[j], currentCards[i]];
    }
    
    // Reorganizar histórico também
    const newHistory = currentCards.map(card => {
        const existing = cardHistory.find(h => h.question === card.question);
        return existing || {
            question: card.question,
            topic: card.topic,
            difficulty: card.difficulty,
            responses: []
        };
    });
    cardHistory = newHistory;
    
    currentIndex = 0;
    showCard();
    
    // Feedback visual
    shuffleBtn.style.transform = 'rotate(360deg)';
    setTimeout(() => {
        shuffleBtn.style.transform = 'rotate(0deg)';
    }, 300);
}

function markCard(type) {
    const currentCard = currentCards[currentIndex];
    
    // Registrar resposta no histórico
    cardHistory[currentIndex].responses.push({
        type: type,
        timestamp: new Date().toISOString()
    });
    
    // Salvar no histórico geral
    saveToGeneralHistory(currentCard, type);
    
    // Atualizar estatísticas
    statistics[type]++;
    updateStatistics();
    
    // Feedback visual
    const buttons = {
        know: knowBtn,
        study: studyBtn,
        dontKnow: dontKnowBtn
    };
    
    const button = buttons[type];
    button.style.transform = 'scale(1.1)';
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 200);
    
    // Avançar para próximo card automaticamente
    setTimeout(() => {
        if (currentIndex < currentCards.length - 1) {
            showNextCard();
        } else {
            // Fim dos cards
            showCompletionMessage();
        }
    }, 300);
}

function updateProgress() {
    const progress = ((currentIndex + 1) / currentCards.length) * 100;
    progressFill.style.width = `${progress}%`;
    currentCardSpan.textContent = currentIndex + 1;
    totalCardsSpan.textContent = currentCards.length;
}

function updateStatistics() {
    knowCount.textContent = statistics.know;
    studyCount.textContent = statistics.study;
    dontKnowCount.textContent = statistics.dontKnow;
}

function resetStatistics() {
    statistics = {
        know: 0,
        study: 0,
        dontKnow: 0
    };
    updateStatistics();
}

function showDetailedReport() {
    const total = statistics.know + statistics.study + statistics.dontKnow;
    
    if (total === 0) {
        alert('Responda alguns flashcards primeiro para ver o relatório!');
        return;
    }
    
    const percentage = Math.round((statistics.know / total) * 100);
    
    // Análise por dificuldade
    const byDifficulty = {1: {know: 0, study: 0, dontKnow: 0}, 2: {know: 0, study: 0, dontKnow: 0}, 3: {know: 0, study: 0, dontKnow: 0}};
    cardHistory.forEach(card => {
        card.responses.forEach(response => {
            byDifficulty[card.difficulty][response.type]++;
        });
    });
    
    // Cards mais errados
    const mostMissed = cardHistory
        .filter(card => card.responses.length > 0)
        .map(card => ({
            ...card,
            missCount: card.responses.filter(r => r.type === 'dontKnow').length
        }))
        .filter(card => card.missCount > 0)
        .sort((a, b) => b.missCount - a.missCount)
        .slice(0, 5);
    
    // Cards mais acertados
    const mostCorrect = cardHistory
        .filter(card => card.responses.length > 0)
        .map(card => ({
            ...card,
            correctCount: card.responses.filter(r => r.type === 'know').length
        }))
        .filter(card => card.correctCount > 0)
        .sort((a, b) => b.correctCount - a.correctCount)
        .slice(0, 5);
    
    // Gerar HTML do relatório
    let html = `
        <div class="report-section">
            <h3>RESUMO GERAL</h3>
            <div class="report-item">
                <span class="report-item-label">Estudante:</span>
                <span class="report-item-value">${userName || 'Não informado'}</span>
            </div>
            <div class="report-item">
                <span class="report-item-label">Total de Respostas:</span>
                <span class="report-item-value">${total}</span>
            </div>
            <div class="report-item">
                <span class="report-item-label">Aproveitamento:</span>
                <span class="report-item-value" style="color: ${percentage >= 70 ? 'var(--secondary-color)' : percentage >= 50 ? 'var(--warning-color)' : 'var(--danger-color)'}">
                    ${percentage}%
                </span>
            </div>
            <div class="report-chart">
                <div class="chart-bar">
                    <span class="chart-label">Sei</span>
                    <div class="chart-bar-container">
                        <div class="chart-bar-fill know" style="width: ${(statistics.know/total)*100}%">
                            ${statistics.know}
                        </div>
                    </div>
                </div>
                <div class="chart-bar">
                    <span class="chart-label">Revisar</span>
                    <div class="chart-bar-container">
                        <div class="chart-bar-fill study" style="width: ${(statistics.study/total)*100}%">
                            ${statistics.study}
                        </div>
                    </div>
                </div>
                <div class="chart-bar">
                    <span class="chart-label">Não Sei</span>
                    <div class="chart-bar-container">
                        <div class="chart-bar-fill dont-know" style="width: ${(statistics.dontKnow/total)*100}%">
                            ${statistics.dontKnow}
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="report-section">
            <h3>DESEMPENHO POR DIFICULDADE</h3>
            ${[1, 2, 3].map(diff => {
                const diffData = byDifficulty[diff];
                const diffTotal = diffData.know + diffData.study + diffData.dontKnow;
                if (diffTotal === 0) return '';
                const diffPercentage = Math.round((diffData.know / diffTotal) * 100);
                const diffLabel = {1: 'Básico', 2: 'Intermediário', 3: 'Avançado'}[diff];
                return `
                    <div class="report-item">
                        <span class="report-item-label">${diffLabel}</span>
                        <span class="report-item-value" style="color: ${diffPercentage >= 70 ? 'var(--secondary-color)' : diffPercentage >= 50 ? 'var(--warning-color)' : 'var(--danger-color)'}">
                            ${diffPercentage}% (${diffData.know}/${diffTotal})
                        </span>
                    </div>
                `;
            }).join('')}
        </div>
        
        ${mostMissed.length > 0 ? `
        <div class="report-section">
            <h3>CARDS QUE MAIS ERROU</h3>
            ${mostMissed.map(card => `
                <div class="report-item">
                    <span class="report-item-label">${card.question.substring(0, 50)}...</span>
                    <span class="report-item-value" style="color: var(--danger-color)">
                        ${card.missCount}x
                    </span>
                </div>
            `).join('')}
            <p style="margin-top: 15px; color: #666; font-size: 0.9rem;">
                <strong>DICA:</strong> Revise estes cards com mais atenção!
            </p>
        </div>
        ` : ''}
        
        ${mostCorrect.length > 0 ? `
        <div class="report-section">
            <h3>CARDS QUE MAIS ACERTOU</h3>
            ${mostCorrect.map(card => `
                <div class="report-item">
                    <span class="report-item-label">${card.question.substring(0, 50)}...</span>
                    <span class="report-item-value" style="color: var(--secondary-color)">
                        ${card.correctCount}x
                    </span>
                </div>
            `).join('')}
            <p style="margin-top: 15px; color: #666; font-size: 0.9rem;">
                <strong>PARABÉNS, ${userName}!</strong> Você domina estes conceitos!
            </p>
        </div>
        ` : ''}
        
        <div class="report-section">
            <h3>RECOMENDAÇÕES</h3>
            <div style="background: #f8f9fa; padding: 15px; border-radius: 10px;">
                ${percentage >= 80 ?
                    `<p><strong>EXCELENTE, ${userName}!</strong> Você está dominando o conteúdo. Continue praticando para manter o conhecimento.</p>` :
                    percentage >= 60 ?
                    '<p><strong>BOM TRABALHO!</strong> Revise os cards marcados como "Não Sei" e continue estudando.</p>' :
                    '<p><strong>CONTINUE PRATICANDO!</strong> Foque nos cards de nível básico primeiro e revise com frequência.</p>'
                }
                ${statistics.dontKnow > statistics.know ?
                    '<p style="margin-top: 10px;"><strong>ATENÇÃO:</strong> Você marcou mais cards como "Não Sei" do que "Sei". Considere revisar o material antes de continuar.</p>' :
                    ''
                }
            </div>
        </div>
    `;
    
    reportContent.innerHTML = html;
    reportModal.style.display = 'flex';
}

function showCompletionMessage() {
    const total = statistics.know + statistics.study + statistics.dontKnow;
    const percentage = total > 0 ? Math.round((statistics.know / total) * 100) : 0;
    
    let message = `Parabéns! Você completou todos os flashcards!\n\n`;
    message += `Seu desempenho:\n`;
    message += `Sei: ${statistics.know}\n`;
    message += `Revisar: ${statistics.study}\n`;
    message += `Não Sei: ${statistics.dontKnow}\n\n`;
    message += `Aproveitamento: ${percentage}%\n\n`;
    
    if (percentage >= 80) {
        message += `Excelente trabalho!\n\n`;
    } else if (percentage >= 60) {
        message += `Bom trabalho! Continue estudando!\n\n`;
    } else {
        message += `Continue praticando! A prática leva à perfeição!\n\n`;
    }
    
    message += `Deseja ver o relatório detalhado?`;
    
    if (confirm(message)) {
        showDetailedReport();
    }
}

function backToTopics() {
    // Confirmar se deseja voltar
    if (statistics.know + statistics.study + statistics.dontKnow > 0) {
        if (!confirm('Deseja voltar aos tópicos? Seu progresso será perdido.')) {
            return;
        }
    }
    
    // Resetar e voltar
    flashcardContainer.style.display = 'none';
    statisticsDiv.style.display = 'none';
    topicSelection.style.display = 'block';
    progressContainer.style.display = 'block';
    
    currentTopic = null;
    currentCards = [];
    currentIndex = 0;
    isFlipped = false;
    cardHistory = [];
    resetStatistics();
}

// Suporte para gestos touch (swipe)
let touchStartX = 0;
let touchEndX = 0;

flashcard.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

flashcard.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, { passive: true });

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - próximo card
            showNextCard();
        } else {
            // Swipe right - card anterior
            showPreviousCard();
        }
    }
}

// Salvar progresso no localStorage
function saveProgress() {
    const progress = {
        topic: currentTopic,
        index: currentIndex,
        statistics: statistics,
        cardHistory: cardHistory,
        difficulty: selectedDifficulty
    };
    localStorage.setItem('flashcards-progress', JSON.stringify(progress));
}

function loadProgress() {
    const saved = localStorage.getItem('flashcards-progress');
    if (saved) {
        const progress = JSON.parse(saved);
        if (confirm('Deseja continuar de onde parou?')) {
            // Restaurar filtro de dificuldade
            selectedDifficulty = progress.difficulty || 'all';
            filterButtons.forEach(btn => {
                btn.classList.toggle('active', btn.dataset.difficulty === selectedDifficulty);
            });
            
            selectTopic(progress.topic);
            currentIndex = progress.index;
            statistics = progress.statistics;
            cardHistory = progress.cardHistory || cardHistory;
            showCard();
            updateStatistics();
        }
    }
}

// Salvar progresso periodicamente
setInterval(saveProgress, 30000); // A cada 30 segundos

// Carregar progresso ao iniciar
window.addEventListener('load', () => {
    loadProgress();
});

// Prevenir perda de dados ao fechar
window.addEventListener('beforeunload', (e) => {
    if (currentCards.length > 0 && (statistics.know + statistics.study + statistics.dontKnow) > 0) {
        saveProgress();
    }
});

// Verificar e solicitar nome do usuário ao carregar
window.addEventListener('DOMContentLoaded', () => {
    if (!userName) {
        const name = prompt('Para começar, digite seu nome:');
        if (name && name.trim()) {
            userName = name.trim();
            localStorage.setItem('userName', userName);
        }
    }
});

// Função para exportar relatório
function exportReport() {
    const reportText = generateReportText();
    const blob = new Blob([reportText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `relatorio-estudo-${userName || 'usuario'}-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Gerar texto do relatório
function generateReportText() {
    const date = new Date().toLocaleString('pt-BR');
    let text = `RELATÓRIO DE ESTUDO - FLASHCARDS DE ANATOMIA\n`;
    text += `${'='.repeat(60)}\n\n`;
    text += `Estudante: ${userName || 'Não informado'}\n`;
    text += `Data: ${date}\n`;
    text += `Tópico: ${currentTopic || 'Não selecionado'}\n\n`;
    
    text += `ESTATÍSTICAS GERAIS\n`;
    text += `${'-'.repeat(60)}\n`;
    text += `Total de cards estudados: ${statistics.know + statistics.study + statistics.dontKnow}\n`;
    text += `Sei: ${statistics.know} (${((statistics.know / (statistics.know + statistics.study + statistics.dontKnow)) * 100 || 0).toFixed(1)}%)\n`;
    text += `Revisar: ${statistics.study} (${((statistics.study / (statistics.know + statistics.study + statistics.dontKnow)) * 100 || 0).toFixed(1)}%)\n`;
    text += `Não Sei: ${statistics.dontKnow} (${((statistics.dontKnow / (statistics.know + statistics.study + statistics.dontKnow)) * 100 || 0).toFixed(1)}%)\n\n`;
    
    text += `CARDS PARA REVISAR\n`;
    text += `${'-'.repeat(60)}\n`;
    cardHistory.forEach((card, index) => {
        const lastResponse = card.responses[card.responses.length - 1];
        if (lastResponse === 'study' || lastResponse === 'dontKnow') {
            text += `${index + 1}. ${card.question.substring(0, 60)}...\n`;
            text += `   Status: ${lastResponse === 'study' ? 'Revisar' : 'Não Sei'}\n\n`;
        }
    });
    
    text += `\n${'-'.repeat(60)}\n`;
    text += `Relatório gerado automaticamente pelo Sistema de Estudo de Anatomia\n`;
    
    return text;
}
