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

// Event Listeners - Content Viewer
document.querySelectorAll('.content-nav-btn').forEach(button => {
    button.addEventListener('click', () => {
        document.querySelectorAll('.content-nav-btn').forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        loadContentSection(button.dataset.section);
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
        updateDueCardsCount();
    });
});

// Filtros de modo de revisão
const reviewModeButtons = document.querySelectorAll('.filter-btn[data-review-mode]');
let selectedReviewMode = 'all';

reviewModeButtons.forEach(button => {
    button.addEventListener('click', () => {
        reviewModeButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        selectedReviewMode = button.dataset.reviewMode;
        updateDueCardsCount();
    });
});

// Atualizar contador de cards devido para revisão
function updateDueCardsCount() {
    const dueCardsCountDiv = document.getElementById('dueCardsCount');
    const dueCardsNumber = document.getElementById('dueCardsNumber');
    
    if (selectedReviewMode === 'due') {
        const dueCards = getCardsDueForReview(flashcardsData);
        dueCardsNumber.textContent = dueCards.length;
        dueCardsCountDiv.style.display = 'block';
    } else {
        dueCardsCountDiv.style.display = 'none';
    }
}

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
    } else if (mode === 'content') {
        document.getElementById('contentViewer').style.display = 'block';
        loadContentSection('anatomia');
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
    document.getElementById('contentViewer').style.display = 'none';
    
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
    let performanceIcon = '';
    if (score >= 80) {
        performance = 'Mandou muito bem!';
        performanceColor = '#2e7d32';
        performanceIcon = '<i class="fas fa-fire"></i>';
    } else if (score >= 60) {
        performance = 'Tá indo bem!';
        performanceColor = '#f57c00';
        performanceIcon = '<i class="fas fa-check"></i>';
    } else {
        performance = 'Vamos melhorar!';
        performanceColor = '#c62828';
        performanceIcon = '<i class="fas fa-book"></i>';
    }
    
    // Gerar relatório por tema
    let topicReportHTML = '';
    if (resultsByTopic && Object.keys(resultsByTopic).length > 1) {
        topicReportHTML = `
            <div class="report-section" style="margin-top: 30px; padding: 20px; background: #f5f5f5; border-radius: 12px;">
                <h3 style="margin-top: 0; color: #333;"><i class="fas fa-chart-bar"></i> Como você foi em cada tema</h3>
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
            <h2><i class="fas fa-bullseye"></i> Seu Resultado</h2>
            <div style="margin-bottom: 15px;">
                <div style="font-size: 0.9rem; color: #666;">Disciplina: ${currentDiscipline}</div>
                <div style="font-size: 0.9rem; color: #666;">Temas: ${selectedTopics.join(', ')}</div>
            </div>
            <div class="quiz-score">${score}%</div>
            <div style="font-size: 1.2rem; color: ${performanceColor}; margin-bottom: 20px; font-weight: bold;">
                <span style="font-size: 1.5rem; margin-right: 8px;">${performanceIcon}</span>${performance}
            </div>
            
            <div class="quiz-performance">
                <div class="performance-item">
                    <div class="performance-label"><i class="fas fa-check-circle"></i> Acertou</div>
                    <div class="performance-value correct">${correct}</div>
                </div>
                <div class="performance-item">
                    <div class="performance-label"><i class="fas fa-times-circle"></i> Errou</div>
                    <div class="performance-value incorrect">${incorrect}</div>
                </div>
                <div class="performance-item">
                    <div class="performance-label">⊘ Pulou</div>
                    <div class="performance-value skipped">${skipped}</div>
                </div>
            </div>
            
            <div class="report-section">
                <div class="report-item">
                    <span class="report-item-label"><i class="fas fa-clock"></i> Tempo:</span>
                    <span class="report-item-value">${minutes}min ${seconds}s</span>
                </div>
                <div class="report-item">
                    <span class="report-item-label">📅 Data:</span>
                    <span class="report-item-value">${new Date().toLocaleString('pt-BR')}</span>
                </div>
            </div>
            
            ${topicReportHTML}
            
            <button onclick="backToModeSelection()" class="report-btn" style="margin-top: 20px;">
                ← Voltar pro Início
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
                <div class="empty-history-icon" style="font-size: 3rem; color: #999;">📭</div>
                <p>Ainda não tem nada aqui!</p>
                <p style="font-size: 0.9rem; margin-top: 10px;">Comece a estudar pra ver seu histórico aparecer aqui</p>
            </div>
        `;
    } else {
        let html = '<h3><i class="fas fa-chart-line"></i> Sua Evolução</h3>';
        
        if (quizHistory.length > 0) {
            // Ordenar por data (mais recente primeiro)
            const sortedQuiz = [...quizHistory].sort((a, b) =>
                new Date(b.date) - new Date(a.date)
            );
            
            // Gráfico de evolução
            html += generateEvolutionChart(sortedQuiz);
            
            // Estatísticas comparativas
            html += generateComparativeStats(sortedQuiz);
            
            // Análise por disciplina
            html += generateDisciplineAnalysis(sortedQuiz);
            
            // Tabela de histórico
            html += `
                <div style="margin-top: 30px;">
                    <h3>Histórico Detalhado</h3>
                    <table class="history-table">
                        <thead>
                            <tr>
                                <th>Data</th>
                                <th>Disciplina</th>
                                <th>Temas</th>
                                <th>Nota</th>
                                <th>Acertos</th>
                                <th>Tempo</th>
                                <th>Evolução</th>
                            </tr>
                        </thead>
                        <tbody>
            `;
            
            sortedQuiz.forEach((attempt, index) => {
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
                
                const discipline = attempt.discipline || 'Anatomia';
                const topics = attempt.topics ? attempt.topics.join(', ') : (attempt.topic || 'Geral');
                
                // Calcular evolução comparando com tentativa anterior da mesma disciplina
                let evolutionHTML = '<span style="color: #999;">-</span>';
                if (index < sortedQuiz.length - 1) {
                    const previousSameDiscipline = sortedQuiz.slice(index + 1).find(a =>
                        (a.discipline || 'Anatomia') === discipline
                    );
                    if (previousSameDiscipline) {
                        const diff = attempt.score - previousSameDiscipline.score;
                        if (diff > 0) {
                            evolutionHTML = `<span style="color: #2e7d32; font-weight: bold;">+${diff}%</span>`;
                        } else if (diff < 0) {
                            evolutionHTML = `<span style="color: #c62828; font-weight: bold;">${diff}%</span>`;
                        } else {
                            evolutionHTML = `<span style="color: #666;">0%</span>`;
                        }
                    }
                }
                
                html += `
                    <tr>
                        <td>${date}</td>
                        <td>${discipline}</td>
                        <td style="max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${topics}">${topics}</td>
                        <td><span class="score-badge ${badgeClass}">${attempt.score}%</span></td>
                        <td>${attempt.correct}/${attempt.total}</td>
                        <td>${minutes}:${seconds.toString().padStart(2, '0')}</td>
                        <td>${evolutionHTML}</td>
                    </tr>
                `;
            });
            
            html += '</tbody></table></div>';
            
        } else {
            html += '<p style="text-align: center; color: #999; padding: 20px;">Nenhum simulado realizado ainda.</p>';
        }
        
        historyContent.innerHTML = html;
    }
    
    historyModal.style.display = 'flex';
}

// Gerar gráfico de evolução temporal
function generateEvolutionChart(history) {
    if (history.length < 2) return '';
    
    const recentAttempts = history.slice(0, 10).reverse(); // Últimas 10 tentativas
    const maxScore = 100;
    const chartHeight = 200;
    
    let points = '';
    let labels = '';
    
    recentAttempts.forEach((attempt, index) => {
        const x = (index / (recentAttempts.length - 1)) * 100;
        const y = chartHeight - (attempt.score / maxScore) * chartHeight;
        points += `${x},${y} `;
        
        const date = new Date(attempt.date);
        const dateStr = `${date.getDate()}/${date.getMonth() + 1}`;
        labels += `
            <div style="position: absolute; left: ${x}%; bottom: -25px; transform: translateX(-50%); font-size: 0.75rem; color: #666;">
                ${dateStr}
            </div>
        `;
    });
    
    return `
        <div class="report-section" style="margin-bottom: 30px;">
            <h3>Evolução de Desempenho</h3>
            <div style="position: relative; padding: 20px; background: #f9f9f9; border-radius: 8px;">
                <svg width="100%" height="${chartHeight}" style="display: block;">
                    <!-- Grade -->
                    <line x1="0" y1="${chartHeight * 0.2}" x2="100%" y2="${chartHeight * 0.2}" stroke="#e0e0e0" stroke-width="1" stroke-dasharray="5,5"/>
                    <line x1="0" y1="${chartHeight * 0.4}" x2="100%" y2="${chartHeight * 0.4}" stroke="#e0e0e0" stroke-width="1" stroke-dasharray="5,5"/>
                    <line x1="0" y1="${chartHeight * 0.6}" x2="100%" y2="${chartHeight * 0.6}" stroke="#e0e0e0" stroke-width="1" stroke-dasharray="5,5"/>
                    <line x1="0" y1="${chartHeight * 0.8}" x2="100%" y2="${chartHeight * 0.8}" stroke="#e0e0e0" stroke-width="1" stroke-dasharray="5,5"/>
                    
                    <!-- Linha de evolução -->
                    <polyline points="${points}" fill="none" stroke="#2e7d32" stroke-width="3" style="vector-effect: non-scaling-stroke;"/>
                    
                    <!-- Pontos -->
                    ${recentAttempts.map((attempt, index) => {
                        const x = (index / (recentAttempts.length - 1)) * 100;
                        const y = chartHeight - (attempt.score / maxScore) * chartHeight;
                        const color = attempt.score >= 80 ? '#2e7d32' : attempt.score >= 60 ? '#f57c00' : '#c62828';
                        return `<circle cx="${x}%" cy="${y}" r="5" fill="${color}" stroke="white" stroke-width="2"/>`;
                    }).join('')}
                </svg>
                <div style="position: relative; height: 30px; margin-top: 10px;">
                    ${labels}
                </div>
                <div style="text-align: center; margin-top: 35px; font-size: 0.85rem; color: #666;">
                    Últimas ${recentAttempts.length} tentativas
                </div>
            </div>
        </div>
    `;
}

// Gerar estatísticas comparativas
function generateComparativeStats(history) {
    const totalAttempts = history.length;
    const avgScore = Math.round(history.reduce((sum, a) => sum + a.score, 0) / totalAttempts);
    const bestScore = Math.max(...history.map(a => a.score));
    const worstScore = Math.min(...history.map(a => a.score));
    
    // Calcular tendência (últimas 5 vs primeiras 5)
    let trend = 'Estável';
    let trendColor = '#666';
    if (history.length >= 5) {
        const recent5 = history.slice(0, 5);
        const first5 = history.slice(-5);
        const recentAvg = recent5.reduce((sum, a) => sum + a.score, 0) / recent5.length;
        const firstAvg = first5.reduce((sum, a) => sum + a.score, 0) / first5.length;
        const diff = recentAvg - firstAvg;
        
        if (diff > 5) {
            trend = `Crescente (+${Math.round(diff)}%)`;
            trendColor = '#2e7d32';
        } else if (diff < -5) {
            trend = `Decrescente (${Math.round(diff)}%)`;
            trendColor = '#c62828';
        }
    }
    
    // Taxa de aproveitamento (>= 60%)
    const passedAttempts = history.filter(a => a.score >= 60).length;
    const passRate = Math.round((passedAttempts / totalAttempts) * 100);
    
    return `
        <div class="report-section" style="margin-bottom: 30px;">
            <h3>Estatísticas Gerais</h3>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px;">
                <div style="padding: 15px; background: #e8f5e9; border-radius: 8px; border-left: 4px solid #2e7d32;">
                    <div style="font-size: 0.85rem; color: #666; margin-bottom: 5px;">Total de Tentativas</div>
                    <div style="font-size: 1.8rem; font-weight: bold; color: #2e7d32;">${totalAttempts}</div>
                </div>
                <div style="padding: 15px; background: #e3f2fd; border-radius: 8px; border-left: 4px solid #1976d2;">
                    <div style="font-size: 0.85rem; color: #666; margin-bottom: 5px;">Média Geral</div>
                    <div style="font-size: 1.8rem; font-weight: bold; color: #1976d2;">${avgScore}%</div>
                </div>
                <div style="padding: 15px; background: #f3e5f5; border-radius: 8px; border-left: 4px solid #7b1fa2;">
                    <div style="font-size: 0.85rem; color: #666; margin-bottom: 5px;">Melhor Nota</div>
                    <div style="font-size: 1.8rem; font-weight: bold; color: #7b1fa2;">${bestScore}%</div>
                </div>
                <div style="padding: 15px; background: #fff3e0; border-radius: 8px; border-left: 4px solid #f57c00;">
                    <div style="font-size: 0.85rem; color: #666; margin-bottom: 5px;">Taxa de Aproveitamento</div>
                    <div style="font-size: 1.8rem; font-weight: bold; color: #f57c00;">${passRate}%</div>
                </div>
                <div style="padding: 15px; background: #fce4ec; border-radius: 8px; border-left: 4px solid ${trendColor};">
                    <div style="font-size: 0.85rem; color: #666; margin-bottom: 5px;">Tendência</div>
                    <div style="font-size: 1.3rem; font-weight: bold; color: ${trendColor};">${trend}</div>
                </div>
            </div>
        </div>
    `;
}

// Gerar análise por disciplina
function generateDisciplineAnalysis(history) {
    const byDiscipline = {};
    
    history.forEach(attempt => {
        const discipline = attempt.discipline || 'Anatomia';
        if (!byDiscipline[discipline]) {
            byDiscipline[discipline] = {
                attempts: 0,
                totalScore: 0,
                bestScore: 0,
                topics: {}
            };
        }
        
        byDiscipline[discipline].attempts++;
        byDiscipline[discipline].totalScore += attempt.score;
        byDiscipline[discipline].bestScore = Math.max(byDiscipline[discipline].bestScore, attempt.score);
        
        // Análise por tema
        if (attempt.resultsByTopic) {
            Object.entries(attempt.resultsByTopic).forEach(([topic, stats]) => {
                if (!byDiscipline[discipline].topics[topic]) {
                    byDiscipline[discipline].topics[topic] = {
                        correct: 0,
                        total: 0
                    };
                }
                byDiscipline[discipline].topics[topic].correct += stats.correct;
                byDiscipline[discipline].topics[topic].total += stats.total;
            });
        }
    });
    
    let html = `
        <div class="report-section" style="margin-bottom: 30px;">
            <h3>Análise por Disciplina</h3>
    `;
    
    Object.entries(byDiscipline).forEach(([discipline, data]) => {
        const avgScore = Math.round(data.totalScore / data.attempts);
        const avgColor = avgScore >= 70 ? '#2e7d32' : avgScore >= 50 ? '#f57c00' : '#c62828';
        
        html += `
            <div style="margin-bottom: 20px; padding: 20px; background: #f9f9f9; border-radius: 8px; border-left: 4px solid ${avgColor};">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                    <h4 style="margin: 0;">${discipline}</h4>
                    <div style="text-align: right;">
                        <div style="font-size: 0.85rem; color: #666;">Média</div>
                        <div style="font-size: 1.5rem; font-weight: bold; color: ${avgColor};">${avgScore}%</div>
                    </div>
                </div>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; margin-bottom: 15px;">
                    <div>
                        <div style="font-size: 0.8rem; color: #666;">Tentativas</div>
                        <div style="font-weight: bold;">${data.attempts}</div>
                    </div>
                    <div>
                        <div style="font-size: 0.8rem; color: #666;">Melhor Nota</div>
                        <div style="font-weight: bold; color: #2e7d32;">${data.bestScore}%</div>
                    </div>
                </div>
        `;
        
        // Desempenho por tema
        if (Object.keys(data.topics).length > 0) {
            html += `<div style="margin-top: 15px; padding-top: 15px; border-top: 1px solid #ddd;">
                <div style="font-size: 0.9rem; font-weight: bold; margin-bottom: 10px; color: #555;">Desempenho por Tema:</div>
            `;
            
            Object.entries(data.topics).forEach(([topic, stats]) => {
                const topicScore = Math.round((stats.correct / stats.total) * 100);
                const topicColor = topicScore >= 70 ? '#2e7d32' : topicScore >= 50 ? '#f57c00' : '#c62828';
                
                html += `
                    <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #eee;">
                        <span style="font-size: 0.85rem;">${topic}</span>
                        <span style="font-weight: bold; color: ${topicColor};">${topicScore}% (${stats.correct}/${stats.total})</span>
                    </div>
                `;
            });
            
            html += '</div>';
        }
        
        html += '</div>';
    });
    
    html += '</div>';
    return html;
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
    
    // Filtrar por modo de revisão
    if (selectedReviewMode === 'due') {
        const dueCards = getCardsDueForReview(currentCards);
        if (dueCards.length === 0) {
            alert('Nenhum card aguardando revisão neste tópico. Todos os cards estão em dia!');
            return;
        }
        currentCards = sortCardsByPriority(dueCards);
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
    progressContainer.style.display = 'block';
    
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
    
    // === GAMIFICAÇÃO: Iniciar timer ===
    if (typeof startCardTimer !== 'undefined') {
        startCardTimer();
    }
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
    
    // Atualizar sistema de revisão espaçada
    const cardId = `${currentCard.topic}-${currentCard.question.substring(0, 50)}`;
    const performance = type === 'know' ? 'know' : type === 'study' ? 'review' : 'forgot';
    updateCardSR(cardId, performance);
    
    // Atualizar estatísticas
    statistics[type]++;
    updateStatistics();
    
    // === GAMIFICAÇÃO ===
    // Parar timer e obter tempo
    const elapsed = stopCardTimer();
    
    // Atualizar estatísticas de gamificação
    if (typeof gamification !== 'undefined') {
        gamification.stats.totalCards++;
        
        // Atualizar combo
        const correct = type === 'know';
        updateCombo(correct);
        
        // Verificar resposta rápida
        if (correct && elapsed < 5) {
            gamification.stats.fastAnswers++;
            addXP(5, '⚡ Resposta Rápida!');
        }
        
        // Atualizar desafio diário
        if (correct) {
            updateDailyChallengeProgress();
        }
        
        // Verificar conquistas
        checkAchievements();
    }
    
    // Feedback visual
    const buttons = {
        know: knowBtn,
        study: studyBtn,
        dontKnow: dontKnowBtn
    };
    
    const button = buttons[type];
    button.style.transform = 'scale(1.1)';
    
    // Criar partículas no botão clicado
    if (typeof createParticles !== 'undefined') {
        const rect = button.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        const color = type === 'know' ? '#4ecdc4' : type === 'study' ? '#ffd700' : '#ff6b6b';
        createParticles(x, y, color);
    }
    
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 200);
    
    // Avançar para próximo card automaticamente
    setTimeout(() => {
        if (currentIndex < currentCards.length - 1) {
            showNextCard();
            // Iniciar timer para próximo card
            if (typeof startCardTimer !== 'undefined') {
                startCardTimer();
            }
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
        alert('Ops! Você precisa responder alguns cards antes de ver o relatório');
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
            <h3><i class="fas fa-chart-pie"></i> Resumo Geral</h3>
            <div class="report-item">
                <span class="report-item-label">👤 Você:</span>
                <span class="report-item-value">${userName || 'Não informado'}</span>
            </div>
            <div class="report-item">
                <span class="report-item-label">📝 Total:</span>
                <span class="report-item-value">${total}</span>
            </div>
            <div class="report-item">
                <span class="report-item-label"><i class="fas fa-bullseye"></i> Aproveitamento:</span>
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
            <h3><i class="fas fa-chart-bar"></i> Como você foi em cada nível</h3>
            ${[1, 2, 3].map(diff => {
                const diffData = byDifficulty[diff];
                const diffTotal = diffData.know + diffData.study + diffData.dontKnow;
                if (diffTotal === 0) return '';
                const diffPercentage = Math.round((diffData.know / diffTotal) * 100);
                const diffLabel = {1: '<i class="fas fa-smile"></i> Básico', 2: '<i class="fas fa-brain"></i> Intermediário', 3: '<i class="fas fa-fire"></i> Avançado'}[diff];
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
            <h3>📌 Precisa revisar mais</h3>
            ${mostMissed.map(card => `
                <div class="report-item">
                    <span class="report-item-label">${card.question.substring(0, 50)}...</span>
                    <span class="report-item-value" style="color: var(--danger-color)">
                        ${card.missCount}x
                    </span>
                </div>
            `).join('')}
            <p style="margin-top: 15px; color: #666; font-size: 0.9rem;">
                <i class="fas fa-lightbulb"></i> <strong>Dica:</strong> Dá uma olhada nesses cards de novo!
            </p>
        </div>
        ` : ''}
        
        ${mostCorrect.length > 0 ? `
        <div class="report-section">
            <h3>⭐ Você manda bem nisso!</h3>
            ${mostCorrect.map(card => `
                <div class="report-item">
                    <span class="report-item-label">${card.question.substring(0, 50)}...</span>
                    <span class="report-item-value" style="color: var(--secondary-color)">
                        ${card.correctCount}x
                    </span>
                </div>
            `).join('')}
            <p style="margin-top: 15px; color: #666; font-size: 0.9rem;">
                <i class="fas fa-trophy"></i> <strong>Mandou bem${userName ? ', ' + userName : ''}!</strong> Você domina esses conceitos!
            </p>
        </div>
        ` : ''}
        
        <div class="report-section">
            <h3><i class="fas fa-lightbulb"></i> O que fazer agora</h3>
            <div style="background: #f8f9fa; padding: 15px; border-radius: 10px;">
                ${percentage >= 80 ?
                    `<p><i class="fas fa-trophy"></i> <strong>Arrasou${userName ? ', ' + userName : ''}!</strong> Você tá dominando o conteúdo. Continua assim!</p>` :
                    percentage >= 60 ?
                    '<p><i class="fas fa-thumbs-up"></i> <strong>Tá indo bem!</strong> Dá uma revisada nos cards que você marcou como "Não Sei".</p>' :
                    '<p><i class="fas fa-dumbbell"></i> <strong>Vamos lá!</strong> Começa pelos cards mais fáceis e vai revisando aos poucos.</p>'
                }
                ${statistics.dontKnow > statistics.know ?
                    '<p style="margin-top: 10px;"><i class="fas fa-exclamation-triangle"></i> <strong>Opa!</strong> Você marcou mais "Não Sei" do que "Sei". Que tal dar uma olhada no material de novo?</p>' :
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
    
    let message = `Eba! Você terminou todos os cards!\n\n`;
    message += `Como você foi:\n`;
    message += `Sei: ${statistics.know}\n`;
    message += `Revisar: ${statistics.study}\n`;
    message += `Não Sei: ${statistics.dontKnow}\n\n`;
    message += `Aproveitamento: ${percentage}%\n\n`;
    
    if (percentage >= 80) {
        message += `Arrasou demais!\n\n`;
    } else if (percentage >= 60) {
        message += `Mandou bem! Continua assim!\n\n`;
    } else {
        message += `Bora praticar mais! Você consegue!\n\n`;
    }
    
    message += `Quer ver o relatório completo?`;
    
    if (confirm(message)) {
        showDetailedReport();
    }
}

function backToTopics() {
    // Confirmar se deseja voltar
    if (statistics.know + statistics.study + statistics.dontKnow > 0) {
        if (!confirm('Quer mesmo voltar? Você vai perder o progresso dessa sessão 😕')) {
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

// Carregar progresso ao iniciar - DESABILITADO para evitar mostrar flashcards automaticamente
// window.addEventListener('load', () => {
//     loadProgress();
// });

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

// Função para carregar conteúdo de estudo
function loadContentSection(section) {
    const contentBody = document.getElementById('contentBody');
    contentBody.innerHTML = '<p style="text-align: center; color: #666; padding: 40px;">Carregando conteúdo...</p>';
    
    const content = getStudyContent(section);
    contentBody.innerHTML = content;
    contentBody.scrollTop = 0;
}

// Função para obter conteúdo de estudo por seção
function getStudyContent(section) {
    const contents = {
        anatomia: `
            <h3>ANATOMIA</h3>
            
            <h4>Sistema Tegumentar</h4>
            <p><strong>Pele:</strong> Maior órgão do corpo humano (~2m², 15% do peso corporal)</p>
            
            <p><strong>Camadas da Pele:</strong></p>
            <ul>
                <li><strong>Epiderme (ectoderme):</strong> Camada mais externa
                    <ul>
                        <li>5 camadas: córnea, lúcida, granulosa, espinhosa e basal</li>
                        <li>Células: queratinócitos (95%), melanócitos, células de Merkel, células de Langerhans</li>
                        <li>Renovação: 30-45 dias</li>
                    </ul>
                </li>
                <li><strong>Derme (mesoderme):</strong> Rica em colágeno e elastina
                    <ul>
                        <li>Camada papilar: tecido conjuntivo frouxo</li>
                        <li>Camada reticular: tecido conjuntivo denso</li>
                        <li>Contém vasos sanguíneos, nervos e receptores sensoriais</li>
                    </ul>
                </li>
                <li><strong>Hipoderme:</strong> Tecido adiposo
                    <ul>
                        <li>Reserva energética</li>
                        <li>Isolamento térmico</li>
                        <li>Proteção mecânica</li>
                    </ul>
                </li>
            </ul>
            
            <h4>Receptores Sensoriais</h4>
            <ul>
                <li><strong>Meissner:</strong> Tato (superficial)</li>
                <li><strong>Pacini/Vater:</strong> Pressão e vibração (profundo)</li>
                <li><strong>Krause:</strong> Frio</li>
                <li><strong>Ruffini:</strong> Calor</li>
                <li><strong>Terminações livres:</strong> Dor, temperatura</li>
            </ul>
            
            <h4>Sistema Muscular</h4>
            <p><strong>Tipos de Músculos:</strong></p>
            <ul>
                <li><strong>Esquelético:</strong> Estriado, voluntário, movimento dos ossos</li>
                <li><strong>Cardíaco:</strong> Estriado, involuntário, contração rítmica</li>
                <li><strong>Liso:</strong> Não estriado, involuntário, órgãos internos</li>
            </ul>
            
            <p><strong>Componentes Anatômicos:</strong></p>
            <ul>
                <li><strong>Ventre muscular:</strong> Parte vermelha (fibras musculares)</li>
                <li><strong>Tendão:</strong> Estrutura branca que conecta músculo ao osso</li>
                <li><strong>Aponeurose:</strong> Tendão em forma de lâmina</li>
                <li><strong>Fáscia:</strong> Membrana que isola as fibras musculares</li>
            </ul>
            
            <h4>Sistema Digestório</h4>
            <p><strong>Divisões:</strong></p>
            <ul>
                <li><strong>Trato Superior:</strong> Boca, faringe, esôfago, estômago</li>
                <li><strong>Trato Inferior:</strong> Intestino delgado, intestino grosso</li>
            </ul>
            
            <p><strong>Digestão:</strong></p>
            <ul>
                <li><strong>Química:</strong> Enzimas transformam moléculas complexas em simples</li>
                <li><strong>Mecânica:</strong> Mastigação e movimentos peristálticos</li>
            </ul>
            
            <h4>Sistema Urinário</h4>
            <p><strong>Estruturas:</strong></p>
            <ul>
                <li><strong>Rins:</strong> Filtração (180L/dia → 1-1,5L urina)</li>
                <li><strong>Néfrons:</strong> 1-1,2 milhões por rim</li>
                <li><strong>Bexiga:</strong> Armazenamento (~800mL máximo)</li>
                <li><strong>Uretra:</strong> Excreção</li>
            </ul>
            
            <p><strong>Funções:</strong></p>
            <ul>
                <li>Filtração do sangue</li>
                <li>Equilíbrio hidroeletrolítico</li>
                <li>Regulação do pH sanguíneo</li>
                <li>Produção de eritropoietina (EPO)</li>
            </ul>
        `,
        psicologia: `
            <h3>PROCESSOS PSICOLÓGICOS BÁSICOS</h3>
            
            <h4>Sensação e Percepção</h4>
            <p><strong>Diferença:</strong></p>
            <ul>
                <li><strong>Sensação:</strong> Processo fisiológico de captar estímulos</li>
                <li><strong>Percepção:</strong> Interpretação cognitiva das sensações</li>
            </ul>
            
            <p><strong>7 Sentidos Humanos:</strong></p>
            <ol>
                <li>Visão</li>
                <li>Audição</li>
                <li>Olfato</li>
                <li>Paladar</li>
                <li>Tato</li>
                <li>Vestibular (equilíbrio)</li>
                <li>Proprioceptivo (posição do corpo)</li>
            </ol>
            
            <p><strong>Teoria da Gestalt:</strong></p>
            <ul>
                <li><strong>Princípio fundamental:</strong> O todo é maior que a soma das partes</li>
                <li><strong>Princípios de organização:</strong>
                    <ul>
                        <li>Proximidade: elementos próximos são agrupados</li>
                        <li>Semelhança: elementos semelhantes são agrupados</li>
                        <li>Fechamento: tendência de completar figuras</li>
                        <li>Continuidade: preferência por linhas contínuas</li>
                    </ul>
                </li>
                <li><strong>Boa forma:</strong> Equilíbrio, simetria, estabilidade e simplicidade</li>
            </ul>
            
            <h4>Memória</h4>
            <p><strong>3 Estágios:</strong></p>
            <ul>
                <li><strong>Sensorial:</strong> Menos de 1 segundo</li>
                <li><strong>Curto Prazo:</strong> 15-30 segundos, capacidade 7±2 itens</li>
                <li><strong>Longo Prazo:</strong> Capacidade ilimitada, permanente</li>
            </ul>
            
            <p><strong>Tipos de Memória de Longo Prazo:</strong></p>
            <ul>
                <li><strong>Explícita (Declarativa):</strong>
                    <ul>
                        <li>Episódica: eventos pessoais</li>
                        <li>Semântica: fatos e conceitos</li>
                    </ul>
                </li>
                <li><strong>Implícita (Não-declarativa):</strong>
                    <ul>
                        <li>Procedural: habilidades motoras</li>
                        <li>Condicionamento clássico</li>
                    </ul>
                </li>
            </ul>
            
            <h4>Emoções</h4>
            <p><strong>7 Emoções Universais (Paul Ekman):</strong></p>
            <ol>
                <li>Alegria</li>
                <li>Tristeza</li>
                <li>Raiva</li>
                <li>Medo</li>
                <li>Nojo</li>
                <li>Surpresa</li>
                <li>Desprezo</li>
            </ol>
            
            <p><strong>Classificação:</strong></p>
            <ul>
                <li><strong>Primárias:</strong> Inatas e universais</li>
                <li><strong>Secundárias:</strong> Aprendidas culturalmente (culpa, vergonha, orgulho)</li>
                <li><strong>De fundo:</strong> Estados gerais (calma, tensão, ansiedade)</li>
            </ul>
            
            <h4>Motivação</h4>
            <p><strong>Pirâmide de Maslow (5 níveis):</strong></p>
            <ol>
                <li><strong>Fisiológicas:</strong> Fome, sede, sono</li>
                <li><strong>Segurança:</strong> Proteção, emprego, saúde</li>
                <li><strong>Pertencimento:</strong> Família, amizade, aceitação</li>
                <li><strong>Estima:</strong> Autoestima, respeito, conquista</li>
                <li><strong>Autorrealização:</strong> Realização do potencial</li>
            </ol>
            
            <p><strong>Tipos:</strong></p>
            <ul>
                <li><strong>Intrínseca:</strong> Motivação interna, realização pessoal</li>
                <li><strong>Extrínseca:</strong> Recompensas ou punições externas</li>
            </ul>
            
            <h4>Pensamento</h4>
            <p><strong>Resolução de Problemas:</strong></p>
            <ul>
                <li><strong>Algoritmo:</strong> Sequência lógica que garante solução</li>
                <li><strong>Heurística:</strong> Atalho mental rápido mas imperfeito</li>
            </ul>
            
            <p><strong>Vieses Cognitivos:</strong></p>
            <ul>
                <li>Tendência de pensar favorecendo certos tipos de informação</li>
                <li>Confiar em figuras de autoridade</li>
                <li>Viés de confirmação: buscar informações que confirmam crenças</li>
            </ul>
        `,
        historia: `
            <h3>HISTÓRIA DA PSICOLOGIA</h3>
            
            <h4>Fundamentos</h4>
            <p><strong>Marco Científico:</strong> 1879 - Wilhelm Wundt cria primeiro laboratório em Leipzig, Alemanha</p>
            
            <p><strong>Definição:</strong> Ciência que estuda o comportamento e os processos mentais</p>
            
            <h4>Estruturalismo (Wilhelm Wundt)</h4>
            <ul>
                <li><strong>Objetivo:</strong> Identificar elementos básicos da consciência</li>
                <li><strong>Método:</strong> Introspecção controlada</li>
                <li><strong>Elementos:</strong> Sensações, sentimentos e imagens</li>
                <li><strong>Analogia:</strong> Mente como química - elementos se combinam</li>
            </ul>
            
            <h4>Funcionalismo (William James)</h4>
            <ul>
                <li><strong>Foco:</strong> Função e utilidade dos processos mentais</li>
                <li><strong>Influência:</strong> Teoria da evolução de Darwin</li>
                <li><strong>Consciência:</strong> Fluxo contínuo (stream of consciousness)</li>
                <li><strong>Pergunta:</strong> Para que serve? Como nos ajuda a adaptar?</li>
                <li><strong>Contribuição:</strong> Base para psicologia aplicada</li>
            </ul>
            
            <h4>Behaviorismo (John B. Watson)</h4>
            <ul>
                <li><strong>Manifesto:</strong> 1913</li>
                <li><strong>Foco:</strong> Comportamento observável e mensurável</li>
                <li><strong>Rejeita:</strong> Introspecção e estudo da consciência</li>
                <li><strong>Fórmula:</strong> Estímulo-Resposta (E-R)</li>
                <li><strong>Mente:</strong> "Caixa preta" não estudável</li>
                <li><strong>B.F. Skinner:</strong> Condicionamento operante (reforço e punição)</li>
            </ul>
            
            <h4>Gestalt (Wertheimer, Köhler, Koffka)</h4>
            <ul>
                <li><strong>Origem:</strong> Alemanha</li>
                <li><strong>Princípio:</strong> O todo é maior que a soma das partes</li>
                <li><strong>Foco:</strong> Percepção</li>
                <li><strong>Insight:</strong> Compreensão súbita da solução</li>
                <li><strong>Princípios:</strong> Proximidade, similaridade, continuidade, fechamento</li>
                <li><strong>Figura-fundo:</strong> Objetos destacados do contexto</li>
            </ul>
            
            <h4>Psicanálise (Sigmund Freud)</h4>
            <ul>
                <li><strong>Foco:</strong> Inconsciente e seus efeitos no comportamento</li>
                <li><strong>Estrutura da Personalidade:</strong>
                    <ul>
                        <li><strong>Id:</strong> Primitivo, busca prazer imediato</li>
                        <li><strong>Ego:</strong> Racional, medeia entre Id e realidade</li>
                        <li><strong>Superego:</strong> Consciência moral, ideais</li>
                    </ul>
                </li>
                <li><strong>Estágios Psicossexuais:</strong>
                    <ol>
                        <li>Oral (0-18 meses)</li>
                        <li>Anal (18 meses - 3 anos)</li>
                        <li>Fálico (3-6 anos) - Complexo de Édipo</li>
                        <li>Latência (6-11 anos)</li>
                        <li>Genital (após puberdade)</li>
                    </ol>
                </li>
                <li><strong>Mecanismos de Defesa:</strong> Repressão, projeção, negação, racionalização, sublimação</li>
                <li><strong>Método:</strong> Interpretação de sonhos, associação livre</li>
            </ul>
            
            <h4>Comparação das Escolas</h4>
            <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
                <tr style="background: #e8f5e9;">
                    <th style="border: 1px solid #ddd; padding: 12px; text-align: left;">Escola</th>
                    <th style="border: 1px solid #ddd; padding: 12px; text-align: left;">Foco</th>
                    <th style="border: 1px solid #ddd; padding: 12px; text-align: left;">Método</th>
                </tr>
                <tr>
                    <td style="border: 1px solid #ddd; padding: 10px;">Estruturalismo</td>
                    <td style="border: 1px solid #ddd; padding: 10px;">Estrutura da consciência</td>
                    <td style="border: 1px solid #ddd; padding: 10px;">Introspecção</td>
                </tr>
                <tr style="background: #f5f5f5;">
                    <td style="border: 1px solid #ddd; padding: 10px;">Funcionalismo</td>
                    <td style="border: 1px solid #ddd; padding: 10px;">Função dos processos mentais</td>
                    <td style="border: 1px solid #ddd; padding: 10px;">Observação e experimentação</td>
                </tr>
                <tr>
                    <td style="border: 1px solid #ddd; padding: 10px;">Behaviorismo</td>
                    <td style="border: 1px solid #ddd; padding: 10px;">Comportamento observável</td>
                    <td style="border: 1px solid #ddd; padding: 10px;">Experimentação (E-R)</td>
                </tr>
                <tr style="background: #f5f5f5;">
                    <td style="border: 1px solid #ddd; padding: 10px;">Gestalt</td>
                    <td style="border: 1px solid #ddd; padding: 10px;">Percepção e organização</td>
                    <td style="border: 1px solid #ddd; padding: 10px;">Experimentação perceptual</td>
                </tr>
                <tr>
                    <td style="border: 1px solid #ddd; padding: 10px;">Psicanálise</td>
                    <td style="border: 1px solid #ddd; padding: 10px;">Inconsciente</td>
                    <td style="border: 1px solid #ddd; padding: 10px;">Análise clínica</td>
                </tr>
            </table>
        `
    };
    
    return contents[section] || '<p>Conteúdo não encontrado.</p>';
}

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.querySelector('.theme-icon');
let isDarkMode = localStorage.getItem('darkMode') === 'true';

// Aplicar tema salvo ao carregar
if (isDarkMode) {
    document.body.classList.add('dark-mode');
    themeIcon.innerHTML = '<i class="fas fa-sun"></i>';
}

themeToggle.addEventListener('click', () => {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('dark-mode');
    themeIcon.innerHTML = isDarkMode ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    localStorage.setItem('darkMode', isDarkMode);
});

// Sistema de Revisão Espaçada (Spaced Repetition)
let spacedRepetitionData = JSON.parse(localStorage.getItem('spacedRepetitionData')) || {};

// Estrutura: { cardId: { level: 0-5, lastReview: timestamp, nextReview: timestamp, reviews: count } }

function initializeCardSR(cardId) {
    if (!spacedRepetitionData[cardId]) {
        spacedRepetitionData[cardId] = {
            level: 0,
            lastReview: null,
            nextReview: Date.now(),
            reviews: 0,
            correctStreak: 0
        };
    }
}

function updateCardSR(cardId, performance) {
    // performance: 'know' (3), 'study' (2), 'dontKnow' (1)
    const card = spacedRepetitionData[cardId];
    const now = Date.now();
    
    card.lastReview = now;
    card.reviews++;
    
    // Intervalos em dias: 1, 3, 7, 14, 30, 60
    const intervals = [1, 3, 7, 14, 30, 60];
    
    if (performance === 'know') {
        card.correctStreak++;
        if (card.level < 5) {
            card.level++;
        }
    } else if (performance === 'study') {
        // Mantém o nível atual
        card.correctStreak = 0;
    } else { // dontKnow
        card.level = Math.max(0, card.level - 1);
        card.correctStreak = 0;
    }
    
    // Calcular próxima revisão
    const daysToAdd = intervals[card.level];
    card.nextReview = now + (daysToAdd * 24 * 60 * 60 * 1000);
    
    // Salvar no localStorage
    localStorage.setItem('spacedRepetitionData', JSON.stringify(spacedRepetitionData));
}

function getCardsDueForReview(cards) {
    const now = Date.now();
    return cards.filter(card => {
        const cardId = `${card.topic}-${card.question.substring(0, 50)}`;
        initializeCardSR(cardId);
        return spacedRepetitionData[cardId].nextReview <= now;
    });
}

function sortCardsByPriority(cards) {
    return cards.sort((a, b) => {
        const cardIdA = `${a.topic}-${a.question.substring(0, 50)}`;
        const cardIdB = `${b.topic}-${b.question.substring(0, 50)}`;
        
        initializeCardSR(cardIdA);
        initializeCardSR(cardIdB);
        
        const dataA = spacedRepetitionData[cardIdA];
        const dataB = spacedRepetitionData[cardIdB];
        
        // Prioridade: menor nível primeiro, depois por data de próxima revisão
        if (dataA.level !== dataB.level) {
            return dataA.level - dataB.level;
        }
        return dataA.nextReview - dataB.nextReview;
    });
}

function getCardLevel(cardId) {
    initializeCardSR(cardId);
    return spacedRepetitionData[cardId].level;
}

function getCardStats(cardId) {
    initializeCardSR(cardId);
    const data = spacedRepetitionData[cardId];
    const levelNames = ['Novo', 'Iniciante', 'Aprendendo', 'Praticando', 'Dominando', 'Dominado'];
    const intervals = ['1 dia', '3 dias', '1 semana', '2 semanas', '1 mês', '2 meses'];
    
    return {
        level: data.level,
        levelName: levelNames[data.level],
        nextInterval: intervals[data.level],
        reviews: data.reviews,
        correctStreak: data.correctStreak,
        nextReview: data.nextReview,
        daysUntilReview: Math.ceil((data.nextReview - Date.now()) / (24 * 60 * 60 * 1000))
    };
}


// ============================================
// SISTEMA DE GAMIFICAÇÃO AGRESSIVO
// ============================================

// Estado Global de Gamificação
const gamification = {
    xp: 0,
    level: 1,
    coins: 0,
    streak: 0,
    lastStudyDate: null,
    combo: 0,
    achievements: [],
    dailyChallenge: {
        target: 20,
        progress: 0,
        completed: false
    },
    stats: {
        totalCards: 0,
        correctAnswers: 0,
        fastAnswers: 0,
        perfectSessions: 0
    }
};

// Níveis e XP necessário
const LEVELS = [
    { level: 1, name: 'Iniciante', xpRequired: 0, coins: 0 },
    { level: 2, name: 'Estudante', xpRequired: 100, coins: 100 },
    { level: 3, name: 'Dedicado', xpRequired: 250, coins: 150 },
    { level: 4, name: 'Aplicado', xpRequired: 500, coins: 200 },
    { level: 5, name: 'Expert', xpRequired: 1000, coins: 300 },
    { level: 6, name: 'Mestre', xpRequired: 2000, coins: 400 },
    { level: 7, name: 'Sábio', xpRequired: 3500, coins: 500 },
    { level: 8, name: 'Gênio', xpRequired: 5500, coins: 750 },
    { level: 9, name: 'Lenda', xpRequired: 8500, coins: 1000 },
    { level: 10, name: 'IMORTAL', xpRequired: 12000, coins: 2000 }
];

// Conquistas disponíveis
const ACHIEVEMENTS = [
    {
        id: 'first_card',
        name: 'Primeira Vitória',
        description: 'Complete seu primeiro flashcard',
        icon: '🎯',
        xp: 50,
        condition: () => gamification.stats.totalCards >= 1
    },
    {
        id: 'streak_3',
        name: 'Consistente',
        description: 'Estude 3 dias seguidos',
        icon: '🔥',
        xp: 100,
        condition: () => gamification.streak >= 3
    },
    {
        id: 'streak_7',
        name: 'Maratonista',
        description: 'Estude 7 dias seguidos',
        icon: '🏃',
        xp: 250,
        condition: () => gamification.streak >= 7
    },
    {
        id: 'streak_30',
        name: 'Imparável',
        description: 'Estude 30 dias seguidos',
        icon: '💪',
        xp: 1000,
        condition: () => gamification.streak >= 30
    },
    {
        id: 'perfect_10',
        name: 'Perfeccionista',
        description: 'Acerte 10 cards seguidos',
        icon: '⭐',
        xp: 150,
        condition: () => gamification.combo >= 10
    },
    {
        id: 'speed_demon',
        name: 'Velocista',
        description: 'Responda 10 cards em menos de 2 minutos',
        icon: '⚡',
        xp: 200,
        condition: () => gamification.stats.fastAnswers >= 10
    },
    {
        id: 'night_owl',
        name: 'Coruja Noturna',
        description: 'Estude após 22h',
        icon: '🦉',
        xp: 100,
        condition: () => {
            const hour = new Date().getHours();
            return hour >= 22 || hour < 6;
        }
    },
    {
        id: 'early_bird',
        name: 'Madrugador',
        description: 'Estude antes das 7h',
        icon: '🌅',
        xp: 100,
        condition: () => new Date().getHours() < 7
    },
    {
        id: 'dedicated_50',
        name: 'Dedicado',
        description: 'Complete 50 flashcards',
        icon: '📚',
        xp: 300,
        condition: () => gamification.stats.totalCards >= 50
    },
    {
        id: 'dedicated_100',
        name: 'Estudioso',
        description: 'Complete 100 flashcards',
        icon: '🎓',
        xp: 500,
        condition: () => gamification.stats.totalCards >= 100
    },
    {
        id: 'dedicated_500',
        name: 'Mestre do Conhecimento',
        description: 'Complete 500 flashcards',
        icon: '👑',
        xp: 2000,
        condition: () => gamification.stats.totalCards >= 500
    },
    {
        id: 'combo_20',
        name: 'Em Chamas',
        description: 'Combo de 20 acertos',
        icon: '🔥',
        xp: 400,
        condition: () => gamification.combo >= 20
    },
    {
        id: 'level_5',
        name: 'Ascensão',
        description: 'Alcance o nível 5',
        icon: '🚀',
        xp: 500,
        condition: () => gamification.level >= 5
    },
    {
        id: 'level_10',
        name: 'Lendário',
        description: 'Alcance o nível 10',
        icon: '⚡',
        xp: 2000,
        condition: () => gamification.level >= 10
    }
];

// Mensagens motivacionais
const MOTIVATIONAL_MESSAGES = {
    combo: {
        5: ['Boa!', 'Mandou bem!', 'Isso aí!'],
        10: ['Incrível!', 'Você está voando!', 'Arrasando!'],
        15: ['SENSACIONAL!', 'IMPARÁVEL!', 'DESTRUINDO!'],
        20: ['LENDÁRIO!', 'VOCÊ É FERA!', 'MONSTRO!']
    },
    correct: ['Perfeito!', 'Excelente!', 'Show!', 'Mandou bem!', 'Isso aí!'],
    incorrect: ['Não desista!', 'Você consegue!', 'Tente novamente!', 'Foco!', 'Vamos lá!'],
    levelUp: [
        'Você está DESTRUINDO!',
        'Continue assim!',
        'Imparável!',
        'Você é INCRÍVEL!',
        'ARRASOU!'
    ]
};

// Timer para respostas
let cardTimer = {
    startTime: null,
    interval: null,
    elapsed: 0
};

// Inicializar gamificação
function initGamification() {
    loadGamificationData();
    updateGamificationUI();
    checkStreak();
    initDailyChallenge();
    setupGamificationListeners();
}

// Carregar dados salvos
function loadGamificationData() {
    const saved = localStorage.getItem('gamification');
    if (saved) {
        const data = JSON.parse(saved);
        Object.assign(gamification, data);
    }
}

// Salvar dados
function saveGamificationData() {
    localStorage.setItem('gamification', JSON.stringify(gamification));
}

// Atualizar UI
function updateGamificationUI() {
    // Atualizar nível
    document.getElementById('levelNumber').textContent = gamification.level;
    document.getElementById('levelName').textContent = getCurrentLevelName();
    
    // Atualizar XP
    const currentLevel = LEVELS.find(l => l.level === gamification.level);
    const nextLevel = LEVELS.find(l => l.level === gamification.level + 1);
    
    if (nextLevel) {
        const xpInLevel = gamification.xp - currentLevel.xpRequired;
        const xpNeeded = nextLevel.xpRequired - currentLevel.xpRequired;
        const percentage = (xpInLevel / xpNeeded) * 100;
        
        document.getElementById('xpBar').style.width = percentage + '%';
        document.getElementById('xpText').textContent = 
            `${Math.floor(xpInLevel)} / ${xpNeeded} XP`;
    } else {
        document.getElementById('xpBar').style.width = '100%';
        document.getElementById('xpText').textContent = 'NÍVEL MÁXIMO!';
    }
    
    // Atualizar streak
    document.getElementById('streakCount').textContent = gamification.streak;
    
    // Atualizar moedas
    document.getElementById('coinsCount').textContent = gamification.coins;
    
    // Atualizar conquistas
    const unlockedCount = gamification.achievements.length;
    document.getElementById('achievementsCount').textContent = unlockedCount;
}

// Obter nome do nível atual
function getCurrentLevelName() {
    const level = LEVELS.find(l => l.level === gamification.level);
    return level ? level.name : 'Iniciante';
}

// Adicionar XP
function addXP(amount, reason = '') {
    const oldLevel = gamification.level;
    gamification.xp += amount;
    
    // Verificar level up
    checkLevelUp(oldLevel);
    
    // Mostrar XP ganho
    showXPGain(amount, reason);
    
    updateGamificationUI();
    saveGamificationData();
}

// Verificar level up
function checkLevelUp(oldLevel) {
    const newLevel = LEVELS.filter(l => gamification.xp >= l.xpRequired).pop();
    
    if (newLevel && newLevel.level > oldLevel) {
        gamification.level = newLevel.level;
        gamification.coins += newLevel.coins;
        showLevelUpModal(newLevel);
        createConfetti();
    }
}

// Mostrar modal de level up
function showLevelUpModal(level) {
    const modal = document.getElementById('levelUpModal');
    document.getElementById('newLevelNumber').textContent = level.level;
    document.getElementById('newLevelName').textContent = level.name;
    document.getElementById('levelUpCoins').textContent = level.coins;
    
    modal.style.display = 'flex';
    
    // Mensagem aleatória
    const messages = MOTIVATIONAL_MESSAGES.levelUp;
    const message = messages[Math.floor(Math.random() * messages.length)];
    modal.querySelector('.level-up-message').textContent = message;
}

// Mostrar XP ganho
function showXPGain(amount, reason) {
    const message = document.createElement('div');
    message.className = 'xp-gain-popup';
    message.innerHTML = `+${amount} XP${reason ? '<br>' + reason : ''}`;
    message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #ffd700, #ffed4e);
        color: #333;
        padding: 20px 40px;
        border-radius: 15px;
        font-size: 1.5rem;
        font-weight: bold;
        z-index: 9999;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        animation: xpPopup 1s ease-out forwards;
    `;
    
    document.body.appendChild(message);
    
    setTimeout(() => {
        message.remove();
    }, 1000);
}

// Adicionar moedas
function addCoins(amount) {
    gamification.coins += amount;
    updateGamificationUI();
    saveGamificationData();
    
    // Animação de moedas caindo
    createCoinAnimation();
}

// Animação de moedas
function createCoinAnimation() {
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const coin = document.createElement('div');
            coin.textContent = '🪙';
            coin.style.cssText = `
                position: fixed;
                top: 20px;
                right: ${100 + Math.random() * 50}px;
                font-size: 2rem;
                z-index: 9999;
                animation: coinFall 1s ease-in forwards;
                pointer-events: none;
            `;
            document.body.appendChild(coin);
            
            setTimeout(() => coin.remove(), 1000);
        }, i * 100);
    }
}

// Sistema de Combo
function updateCombo(correct) {
    if (correct) {
        gamification.combo++;
        gamification.stats.correctAnswers++;
        
        // Mostrar combo se >= 3
        if (gamification.combo >= 3) {
            showComboCounter();
        }
        
        // Mensagem motivacional baseada no combo
        if (gamification.combo >= 5) {
            const tier = Math.floor(gamification.combo / 5) * 5;
            const messages = MOTIVATIONAL_MESSAGES.combo[tier] || MOTIVATIONAL_MESSAGES.combo[20];
            if (messages) {
                showMotivationalMessage(messages[Math.floor(Math.random() * messages.length)]);
            }
        }
        
        // XP com multiplicador de combo
        const multiplier = 1 + (gamification.combo * 0.1);
        const baseXP = 10;
        const bonusXP = Math.floor(baseXP * multiplier) - baseXP;
        
        addXP(Math.floor(baseXP * multiplier), bonusXP > 0 ? `Combo x${multiplier.toFixed(1)}!` : '');
        
    } else {
        // Resetar combo
        if (gamification.combo >= 3) {
            showMotivationalMessage(
                MOTIVATIONAL_MESSAGES.incorrect[Math.floor(Math.random() * MOTIVATIONAL_MESSAGES.incorrect.length)]
            );
        }
        gamification.combo = 0;
        hideComboCounter();
    }
    
    checkAchievements();
    saveGamificationData();
}

// Mostrar contador de combo
function showComboCounter() {
    const counter = document.getElementById('comboCounter');
    const number = document.getElementById('comboNumber');
    const multiplier = document.getElementById('comboMultiplier');
    
    number.textContent = gamification.combo;
    multiplier.textContent = `x${(1 + gamification.combo * 0.1).toFixed(1)}`;
    
    counter.style.display = 'block';
    
    // Esconder após 2 segundos
    setTimeout(() => {
        if (gamification.combo < 3) {
            hideComboCounter();
        }
    }, 2000);
}

// Esconder contador de combo
function hideComboCounter() {
    const counter = document.getElementById('comboCounter');
    counter.style.display = 'none';
}

// Mostrar mensagem motivacional
function showMotivationalMessage(text) {
    const message = document.getElementById('motivationalMessage');
    const textElement = document.getElementById('motivationalText');
    
    textElement.textContent = text;
    message.style.display = 'block';
    
    setTimeout(() => {
        message.style.display = 'none';
    }, 2000);
}

// Sistema de Streak
function checkStreak() {
    const today = new Date().toDateString();
    const lastDate = gamification.lastStudyDate;
    
    if (!lastDate) {
        // Primeiro dia
        gamification.streak = 1;
        gamification.lastStudyDate = today;
    } else if (lastDate === today) {
        // Já estudou hoje
        return;
    } else {
        const last = new Date(lastDate);
        const now = new Date(today);
        const diffDays = Math.floor((now - last) / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) {
            // Dia consecutivo
            gamification.streak++;
            gamification.lastStudyDate = today;
            
            // Bônus de streak
            const bonusXP = gamification.streak * 5;
            addXP(bonusXP, `Streak de ${gamification.streak} dias!`);
            addCoins(gamification.streak * 2);
        } else if (diffDays > 1) {
            // Perdeu o streak
            if (gamification.streak >= 3) {
                showStreakLostMessage(gamification.streak);
            }
            gamification.streak = 1;
            gamification.lastStudyDate = today;
        }
    }
    
    updateGamificationUI();
    saveGamificationData();
}

// Mostrar aviso de streak perdido
function showStreakLostMessage(lostStreak) {
    alert(`Você perdeu seu streak de ${lostStreak} dias! 😢\nMas não desista! Comece um novo streak hoje!`);
}

// Verificar se streak está em risco
function checkStreakRisk() {
    const today = new Date().toDateString();
    const lastDate = gamification.lastStudyDate;
    
    if (lastDate && lastDate !== today) {
        const last = new Date(lastDate);
        const now = new Date();
        const diffHours = Math.floor((now - last) / (1000 * 60 * 60));
        
        // Se passou mais de 20 horas, mostrar aviso
        if (diffHours >= 20 && diffHours < 24) {
            showStreakWarning();
        }
    }
}

// Mostrar aviso de streak em risco
function showStreakWarning() {
    const warning = document.getElementById('streakWarning');
    document.getElementById('warningStreakDays').textContent = gamification.streak;
    warning.style.display = 'flex';
}

// Sistema de Conquistas
function checkAchievements() {
    ACHIEVEMENTS.forEach(achievement => {
        // Se já desbloqueou, pular
        if (gamification.achievements.includes(achievement.id)) {
            return;
        }
        
        // Verificar condição
        if (achievement.condition()) {
            unlockAchievement(achievement);
        }
    });
}

// Desbloquear conquista
function unlockAchievement(achievement) {
    gamification.achievements.push(achievement.id);
    addXP(achievement.xp, 'Conquista!');
    showAchievementToast(achievement);
    saveGamificationData();
}

// Mostrar toast de conquista
function showAchievementToast(achievement) {
    const toast = document.getElementById('achievementToast');
    document.getElementById('achievementName').textContent = achievement.name;
    document.getElementById('achievementDescription').textContent = achievement.description;
    document.getElementById('achievementXP').textContent = achievement.xp;
    toast.querySelector('.achievement-icon').textContent = achievement.icon;
    
    toast.style.display = 'flex';
    
    setTimeout(() => {
        toast.style.animation = 'toastSlideOut 0.5s ease-out forwards';
        setTimeout(() => {
            toast.style.display = 'none';
            toast.style.animation = '';
        }, 500);
    }, 3000);
}

// Desafio Diário
function initDailyChallenge() {
    const today = new Date().toDateString();
    const savedChallenge = localStorage.getItem('dailyChallenge');
    
    if (savedChallenge) {
        const data = JSON.parse(savedChallenge);
        if (data.date === today) {
            gamification.dailyChallenge = data.challenge;
        } else {
            // Novo dia, novo desafio
            resetDailyChallenge();
        }
    } else {
        resetDailyChallenge();
    }
    
    updateDailyChallengeUI();
}

// Resetar desafio diário
function resetDailyChallenge() {
    gamification.dailyChallenge = {
        target: 20,
        progress: 0,
        completed: false
    };
    saveDailyChallenge();
}

// Salvar desafio diário
function saveDailyChallenge() {
    const today = new Date().toDateString();
    localStorage.setItem('dailyChallenge', JSON.stringify({
        date: today,
        challenge: gamification.dailyChallenge
    }));
}

// Atualizar progresso do desafio
function updateDailyChallengeProgress() {
    if (!gamification.dailyChallenge.completed) {
        gamification.dailyChallenge.progress++;
        
        if (gamification.dailyChallenge.progress >= gamification.dailyChallenge.target) {
            completeDailyChallenge();
        }
        
        updateDailyChallengeUI();
        saveDailyChallenge();
    }
}

// Completar desafio diário
function completeDailyChallenge() {
    gamification.dailyChallenge.completed = true;
    addXP(500, 'Desafio Diário Completo!');
    addCoins(100);
    showMotivationalMessage('🎉 DESAFIO COMPLETO! 🎉');
}

// Atualizar UI do desafio
function updateDailyChallengeUI() {
    const challenge = document.getElementById('dailyChallenge');
    const progress = gamification.dailyChallenge.progress;
    const target = gamification.dailyChallenge.target;
    const percentage = (progress / target) * 100;
    
    document.getElementById('challengeProgressFill').style.width = percentage + '%';
    document.getElementById('challengeProgressText').textContent = `${progress}/${target}`;
    
    if (gamification.dailyChallenge.completed) {
        challenge.style.opacity = '0.7';
        document.getElementById('challengeDescription').textContent = '✅ Desafio Completo!';
    }
    
    // Mostrar desafio apenas no modo flashcard
    if (document.getElementById('flashcardContainer').style.display !== 'none') {
        challenge.style.display = 'flex';
    }
}

// Timer do Card
function startCardTimer() {
    cardTimer.startTime = Date.now();
    cardTimer.elapsed = 0;
    
    cardTimer.interval = setInterval(() => {
        cardTimer.elapsed = (Date.now() - cardTimer.startTime) / 1000;
        document.getElementById('timerDisplay').textContent = cardTimer.elapsed.toFixed(1) + 's';
    }, 100);
}

// Parar timer
function stopCardTimer() {
    if (cardTimer.interval) {
        clearInterval(cardTimer.interval);
        cardTimer.interval = null;
    }
    return cardTimer.elapsed;
}

// Verificar resposta rápida
function checkFastAnswer(elapsed) {
    if (elapsed < 5) {
        gamification.stats.fastAnswers++;
        addXP(5, '⚡ Resposta Rápida!');
        checkAchievements();
    }
}

// Criar confete
function createConfetti() {
    const colors = ['#ffd700', '#ff6b6b', '#4ecdc4', '#95e1d3', '#f9ca24'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 0.5 + 's';
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 3000);
        }, i * 30);
    }
}

// Criar partículas
function createParticles(x, y, color) {
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.background = color;
        
        const angle = (Math.PI * 2 * i) / 15;
        const velocity = 50 + Math.random() * 50;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;
        
        particle.style.setProperty('--tx', tx + 'px');
        particle.style.setProperty('--ty', ty + 'px');
        
        document.body.appendChild(particle);
        
        setTimeout(() => particle.remove(), 800);
    }
}

// Mostrar galeria de conquistas
function showAchievementsGallery() {
    const modal = document.getElementById('achievementsModal');
    const grid = document.getElementById('achievementsGrid');
    
    grid.innerHTML = '';
    
    ACHIEVEMENTS.forEach(achievement => {
        const unlocked = gamification.achievements.includes(achievement.id);
        
        const card = document.createElement('div');
        card.className = 'achievement-card' + (unlocked ? '' : ' locked');
        card.innerHTML = `
            <div class="achievement-card-icon">${achievement.icon}</div>
            <div class="achievement-card-name">${achievement.name}</div>
            <div class="achievement-card-description">${achievement.description}</div>
            <div class="achievement-card-reward">+${achievement.xp} XP</div>
        `;
        
        grid.appendChild(card);
    });
    
    modal.style.display = 'flex';
}

// Setup de listeners
function setupGamificationListeners() {
    // Fechar modal de level up
    document.getElementById('closeLevelUpModal').addEventListener('click', () => {
        document.getElementById('levelUpModal').style.display = 'none';
    });
    
    // Fechar aviso de streak
    document.getElementById('closeStreakWarning').addEventListener('click', () => {
        document.getElementById('streakWarning').style.display = 'none';
    });
    
    // Botão de conquistas
    document.getElementById('achievementsBtn').addEventListener('click', showAchievementsGallery);
    
    // Fechar modal de conquistas
    document.getElementById('closeAchievementsModal').addEventListener('click', () => {
        document.getElementById('achievementsModal').style.display = 'none';
    });
    
    // Verificar streak em risco ao carregar
    checkStreakRisk();
}

// Integração com sistema existente já feita diretamente nas funções markCard e showCard

// Adicionar animação de XP popup ao CSS dinamicamente
const style = document.createElement('style');
style.textContent = `
    @keyframes xpPopup {
        0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 0;
        }
        50% {
            transform: translate(-50%, -50%) scale(1.2);
            opacity: 1;
        }
        100% {
            transform: translate(-50%, -100%) scale(1);
            opacity: 0;
        }
    }
    
    @keyframes coinFall {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(80px) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes toastSlideOut {
        0% {
            right: 20px;
            opacity: 1;
        }
        100% {
            right: -400px;
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Inicializar quando o DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGamification);
} else {
    initGamification();
}

// Exportar funções para uso global
window.gamification = gamification;
window.addXP = addXP;
window.addCoins = addCoins;
window.updateCombo = updateCombo;
window.checkAchievements = checkAchievements;
window.showAchievementsGallery = showAchievementsGallery;
