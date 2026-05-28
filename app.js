console.log('=== APP.JS CARREGADO ===');

// Variáveis globais
let userName = localStorage.getItem('userName') || '';
let currentMode = null;
let currentTopic = null;
let currentCards = [];
let currentIndex = 0;
let isFlipped = false;
let selectedDifficulty = 'all';
let cardHistory = [];
let statistics = {
    know: 0,
    study: 0,
    dontKnow: 0
};
let quizQuestions = [];
let currentQuestionIndex = 0;
let quizAnswers = [];
let quizStartTime = null;
let quizTopic = null;

// Variáveis de elementos DOM (serão inicializadas após DOMContentLoaded)
let modeSelection;
let topicSelection;
let progressContainer;
let flashcardContainer;
let flashcard;
let cardQuestion;
let cardAnswer;
let cardTopic;
let cardTopicBack;
let progressFill;
let currentCardSpan;
let totalCardsSpan;
let statisticsDiv;
let knowCount;
let studyCount;
let dontKnowCount;
let reportModal;
let reportContent;
let topicButtons;
let filterButtons;
let prevBtn;
let nextBtn;
let shuffleBtn;
let knowBtn;
let studyBtn;
let dontKnowBtn;
let backBtn;
let reportBtn;
let closeModal;
let quizTopicSelection;
let quizContainer;
let quizTopicTitle;
let currentQuestionSpan;
let totalQuestionsSpan;
let questionText;
let quizOptions;
let quizPrevBtn;
let quizNextBtn;
let quizBackBtn;
let quizTopicBackBtn;
let viewHistoryBtn;
let historyModal;
let historyContent;
let closeHistoryModal;

// Aguardar o DOM estar pronto antes de inicializar
document.addEventListener('DOMContentLoaded', function() {
    console.log('=== DOM CARREGADO - INICIALIZANDO ===');
    
    // Inicializar elementos DOM
    modeSelection = document.getElementById('modeSelection');
    topicSelection = document.getElementById('topicSelection');
    progressContainer = document.querySelector('.progress-container');
    flashcardContainer = document.getElementById('flashcardContainer');
    flashcard = document.getElementById('flashcard');
    cardQuestion = document.getElementById('cardQuestion');
    cardAnswer = document.getElementById('cardAnswer');
    cardTopic = document.getElementById('cardTopic');
    cardTopicBack = document.getElementById('cardTopicBack');
    progressFill = document.getElementById('progressFill');
    currentCardSpan = document.getElementById('currentCard');
    totalCardsSpan = document.getElementById('totalCards');
    statisticsDiv = document.getElementById('statistics');
    knowCount = document.getElementById('knowCount');
    studyCount = document.getElementById('studyCount');
    dontKnowCount = document.getElementById('dontKnowCount');
    reportModal = document.getElementById('reportModal');
    reportContent = document.getElementById('reportContent');
    topicButtons = document.querySelectorAll('.topic-btn');
    filterButtons = document.querySelectorAll('.filter-btn');
    prevBtn = document.getElementById('prevBtn');
    nextBtn = document.getElementById('nextBtn');
    shuffleBtn = document.getElementById('shuffleBtn');
    knowBtn = document.getElementById('knowBtn');
    studyBtn = document.getElementById('studyBtn');
    dontKnowBtn = document.getElementById('dontKnowBtn');
    backBtn = document.getElementById('backBtn');
    reportBtn = document.getElementById('reportBtn');
    closeModal = document.getElementById('closeModal');
    quizTopicSelection = document.getElementById('quizTopicSelection');
    quizContainer = document.getElementById('quizContainer');
    quizTopicTitle = document.getElementById('quizTopicTitle');
    currentQuestionSpan = document.getElementById('currentQuestion');
    totalQuestionsSpan = document.getElementById('totalQuestions');
    questionText = document.getElementById('questionText');
    quizOptions = document.getElementById('quizOptions');
    quizPrevBtn = document.getElementById('quizPrevBtn');
    quizNextBtn = document.getElementById('quizNextBtn');
    quizBackBtn = document.getElementById('quizBackBtn');
    quizTopicBackBtn = document.getElementById('quizTopicBackBtn');
    viewHistoryBtn = document.getElementById('viewHistoryBtn');
    historyModal = document.getElementById('historyModal');
    historyContent = document.getElementById('historyContent');
    closeHistoryModal = document.getElementById('closeHistoryModal');
    
    console.log('Elementos DOM inicializados');
    console.log('Botões de modo encontrados:', document.querySelectorAll('.mode-btn').length);
    
    // Event listeners dos botões de modo
    document.querySelectorAll('.mode-btn').forEach(button => {
        button.addEventListener('click', () => {
            console.log('Botão de modo clicado:', button.dataset.mode);
            const mode = button.dataset.mode;
            selectMode(mode);
        });
    });
    console.log('Event listeners dos botões de modo adicionados');
    
    // Event listeners para navegação de conteúdo
    document.querySelectorAll('.content-nav-btn').forEach(button => {
        button.addEventListener('click', () => {
            document.querySelectorAll('.content-nav-btn').forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            loadContentSection(button.dataset.section);
        });
    });
    
    // Event listeners para histórico
    viewHistoryBtn.addEventListener('click', showHistory);
    closeHistoryModal.addEventListener('click', () => {
        historyModal.style.display = 'none';
    });
    
    // Event listeners para quiz (antigo - pode ser removido se não usado)
    document.querySelectorAll('[data-quiz-topic]').forEach(button => {
        button.addEventListener('click', () => {
            const topic = button.dataset.quizTopic;
            startQuiz(topic);
        });
    });
    
    // Navegação do quiz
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
    
    // Elementos do quiz por disciplina
    const quizDisciplineSelection = document.getElementById('quizDisciplineSelection');
    const disciplineBackBtn = document.getElementById('disciplineBackBtn');
    const quizTopicsContainer = document.getElementById('quizTopicsContainer');
    const startQuizBtn = document.getElementById('startQuizBtn');
    const quizDisciplineTitle = document.getElementById('quizDisciplineTitle');
    let currentDiscipline = null;
    let selectedTopics = [];
    let selectedQuizDifficulty = 'all';
    
    // Event listeners para seleção de disciplina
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
    
    // Filtro de dificuldade do quiz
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
    
    // Botão para iniciar quiz
    startQuizBtn.addEventListener('click', () => {
        if (selectedTopics.length > 0) {
            startQuizWithTopics();
        }
    });
    
    // Botões de seleção de tópicos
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
    
    // Funções auxiliares do quiz (movidas para dentro do DOMContentLoaded)
    function selectDiscipline(discipline) {
        currentDiscipline = discipline;
        selectedTopics = [];
        quizDisciplineSelection.style.display = 'none';
        quizTopicSelection.style.display = 'block';
        quizDisciplineTitle.textContent = `Disciplina: ${discipline}`;
        loadTopicsForDiscipline(discipline);
    }
    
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
    
    function updateStartQuizButton() {
        startQuizBtn.disabled = selectedTopics.length === 0;
        if (selectedTopics.length > 0) {
            startQuizBtn.textContent = `Iniciar Simulado (${selectedTopics.length} ${selectedTopics.length === 1 ? 'tema' : 'temas'})`;
        } else {
            startQuizBtn.textContent = 'Selecione pelo menos um tema';
        }
    }
    
    function startQuizWithTopics() {
        quizStartTime = new Date();
        let allQuestions = getQuestionsByTopics(currentDiscipline, selectedTopics);
        if (selectedQuizDifficulty !== 'all') {
            allQuestions = getQuestionsByDifficulty(allQuestions, selectedQuizDifficulty);
        }
        if (allQuestions.length === 0) {
            alert('Não há questões disponíveis para os temas e dificuldade selecionados.');
            return;
        }
        quizQuestions = shuffleArray([...allQuestions]).slice(0, Math.min(QUESTIONS_PER_QUIZ, allQuestions.length));
        quizQuestions = quizQuestions.map(q => ({
            ...q,
            options: shuffleArray([...q.options])
        }));
        currentQuestionIndex = 0;
        quizAnswers = new Array(quizQuestions.length).fill(null);
        quizTopicSelection.style.display = 'none';
        quizContainer.style.display = 'block';
        quizTopicTitle.textContent = `Simulado: ${currentDiscipline}`;
        totalQuestionsSpan.textContent = quizQuestions.length;
        showQuestion();
    }
    
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        selectedDifficulty = button.dataset.difficulty;
        updateDueCardsCount();
    });
});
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
topicButtons.forEach(button => {
    button.addEventListener('click', () => {
        const topic = button.dataset.topic;
        selectTopic(topic);
    });
});

// Event listeners dos botões de navegação e ações
console.log('Adicionando event listeners dos botões...');
prevBtn.addEventListener('click', showPreviousCard);
nextBtn.addEventListener('click', showNextCard);
shuffleBtn.addEventListener('click', shuffleCards);
backBtn.addEventListener('click', backToTopics);
knowBtn.addEventListener('click', () => markCard('know'));
studyBtn.addEventListener('click', () => markCard('study'));
dontKnowBtn.addEventListener('click', () => markCard('dontKnow'));
reportBtn.addEventListener('click', showDetailedReport);
document.getElementById('exportBtn').addEventListener('click', exportReport);
closeModal.addEventListener('click', () => {
    reportModal.style.display = 'none';
});
reportModal.addEventListener('click', (e) => {
    if (e.target === reportModal) {
        reportModal.style.display = 'none';
    }
});
flashcard.addEventListener('click', flipCard);
console.log('Event listeners dos botões adicionados com sucesso!');

function showGeneralReport() {
    const allHistory = JSON.parse(localStorage.getItem('allCardHistory') || '[]');
    if (allHistory.length === 0) {
        alert('Você ainda não estudou nenhum card. Comece estudando um tópico!');
        return;
    }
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
    topicSelection.style.display = 'none';
    flashcardContainer.style.display = 'none';
    statisticsDiv.style.display = 'none';
    quizDisciplineSelection.style.display = 'none';
    quizTopicSelection.style.display = 'none';
    quizContainer.style.display = 'none';
    progressContainer.style.display = 'none';
    document.getElementById('contentViewer').style.display = 'none';
    modeSelection.style.display = 'block';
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
    let allQuestions = topic === 'Geral'
        ? quizQuestionsData
        : quizQuestionsData.filter(q => q.topic === topic);
    quizQuestions = shuffleArray([...allQuestions]).slice(0, Math.min(10, allQuestions.length));
    quizQuestions = quizQuestions.map(q => ({
        ...q,
        options: shuffleArray([...q.options])
    }));
    currentQuestionIndex = 0;
    quizAnswers = new Array(quizQuestions.length).fill(null);
    quizTopicSelection.style.display = 'none';
    quizContainer.style.display = 'block';
    quizTopicTitle.textContent = `Simulado: ${topic}`;
    totalQuestionsSpan.textContent = quizQuestions.length;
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
    currentQuestionSpan.textContent = currentQuestionIndex + 1;
    questionText.textContent = question.question;
    quizOptions.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'quiz-option';
        optionDiv.dataset.letter = letters[index];
        optionDiv.dataset.index = index;
        optionDiv.textContent = option.text;
        if (quizAnswers[currentQuestionIndex] === index) {
            optionDiv.classList.add('selected');
        }
        optionDiv.addEventListener('click', () => selectOption(index));
        quizOptions.appendChild(optionDiv);
    });
    quizPrevBtn.disabled = currentQuestionIndex === 0;
    if (currentQuestionIndex === quizQuestions.length - 1) {
        quizNextBtn.textContent = 'Finalizar';
        quizNextBtn.classList.add('primary');
    } else {
        quizNextBtn.textContent = 'Próxima';
    }
}
function selectOption(index) {
    quizAnswers[currentQuestionIndex] = index;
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
        finishQuiz();
    }
}
function finishQuiz() {
    const endTime = new Date();
    const duration = Math.round((endTime - quizStartTime) / 1000);
    let correct = 0;
    let incorrect = 0;
    let skipped = 0;
    const resultsByTopic = {};
    quizQuestions.forEach((q, i) => {
        const answer = quizAnswers[i];
        const topic = q.topic;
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
                    <div class="performance-label"><i class="fas fa-forward"></i> Pulou</div>
                    <div class="performance-value skipped">${skipped}</div>
                </div>
            </div>
            <div class="report-section">
                <div class="report-item">
                    <span class="report-item-label"><i class="fas fa-clock"></i> Tempo:</span>
                    <span class="report-item-value">${minutes}min ${seconds}s</span>
                </div>
                <div class="report-item">
                    <span class="report-item-label"><i class="fas fa-calendar"></i> Data:</span>
                    <span class="report-item-value">${new Date().toLocaleString('pt-BR')}</span>
                </div>
            </div>
            ${topicReportHTML}
            <button id="backToStartBtn" class="report-btn" style="margin-top: 20px;">
                <i class="fas fa-home"></i> Voltar ao Início
            </button>
        </div>
    `;
    quizContainer.innerHTML = html;
    
    // Adicionar event listener ao botão após criar o HTML
    const backToStartBtn = document.getElementById('backToStartBtn');
    if (backToStartBtn) {
        backToStartBtn.addEventListener('click', backToModeSelection);
    }
}
function showHistory() {
    const flashcardHistory = JSON.parse(localStorage.getItem('allCardHistory') || '[]');
    const quizHistory = JSON.parse(localStorage.getItem('quizHistory') || '[]');
    if (flashcardHistory.length === 0 && quizHistory.length === 0) {
        historyContent.innerHTML = `
            <div class="empty-history">
                <div class="empty-history-icon" style="font-size: 3rem; color: #999;"><i class="fas fa-inbox"></i></div>
                <p>Ainda não tem nada aqui!</p>
                <p style="font-size: 0.9rem; margin-top: 10px;">Comece a estudar pra ver seu histórico aparecer aqui</p>
            </div>
        `;
    } else {
        let html = '<h3><i class="fas fa-chart-line"></i> Sua Evolução</h3>';
        if (quizHistory.length > 0) {
            const sortedQuiz = [...quizHistory].sort((a, b) =>
                new Date(b.date) - new Date(a.date)
            );
            html += generateEvolutionChart(sortedQuiz);
            html += generateComparativeStats(sortedQuiz);
            html += generateDisciplineAnalysis(sortedQuiz);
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
function generateEvolutionChart(history) {
    if (history.length < 2) return '';
    const recentAttempts = history.slice(0, 10).reverse();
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
function generateComparativeStats(history) {
    const totalAttempts = history.length;
    const avgScore = Math.round(history.reduce((sum, a) => sum + a.score, 0) / totalAttempts);
    const bestScore = Math.max(...history.map(a => a.score));
    const worstScore = Math.min(...history.map(a => a.score));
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

// Event listener para navegação por teclado
document.addEventListener('keydown', (e) => {
    if (flashcardContainer.style.display === 'none') return;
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
function selectTopic(topic) {
    currentTopic = topic;
    let allCards = flashcardsData.filter(card => card.topic === topic);
    if (allCards.length === 0) {
        alert('Nenhum flashcard encontrado para este tópico.');
        return;
    }
    if (selectedDifficulty === 'all') {
        currentCards = allCards;
    } else {
        currentCards = allCards.filter(card => card.difficulty === parseInt(selectedDifficulty));
    }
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
    currentIndex = 0;
    isFlipped = false;
    cardHistory = currentCards.map(card => ({
        question: card.question,
        topic: card.topic,
        difficulty: card.difficulty,
        responses: []
    }));
    resetStatistics();
    topicSelection.style.display = 'none';
    flashcardContainer.style.display = 'block';
    statisticsDiv.style.display = 'block';
    progressContainer.style.display = 'block';
    showCard();
    updateProgress();
}
function showCard() {
    if (currentCards.length === 0) return;
    const card = currentCards[currentIndex];
    if (isFlipped) {
        flashcard.classList.remove('flipped');
        isFlipped = false;
    }
    cardQuestion.innerHTML = `${card.question} ${getDifficultyBadge(card.difficulty)}`;
    cardAnswer.textContent = card.answer;
    cardTopic.textContent = card.topic;
    cardTopicBack.textContent = card.topic;
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === currentCards.length - 1;
    updateProgress();
    flashcard.style.animation = 'fadeIn 0.3s ease';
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
    for (let i = currentCards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [currentCards[i], currentCards[j]] = [currentCards[j], currentCards[i]];
    }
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
    shuffleBtn.style.transform = 'rotate(360deg)';
    setTimeout(() => {
        shuffleBtn.style.transform = 'rotate(0deg)';
    }, 300);
}
function markCard(type) {
    const currentCard = currentCards[currentIndex];
    cardHistory[currentIndex].responses.push({
        type: type,
        timestamp: new Date().toISOString()
    });
    saveToGeneralHistory(currentCard, type);
    const cardId = `${currentCard.topic}-${currentCard.question.substring(0, 50)}`;
    const performance = type === 'know' ? 'know' : type === 'study' ? 'review' : 'forgot';
    updateCardSR(cardId, performance);
    statistics[type]++;
    updateStatistics();
    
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
    setTimeout(() => {
        if (currentIndex < currentCards.length - 1) {
            showNextCard();
        } else {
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
    const byDifficulty = {1: {know: 0, study: 0, dontKnow: 0}, 2: {know: 0, study: 0, dontKnow: 0}, 3: {know: 0, study: 0, dontKnow: 0}};
    cardHistory.forEach(card => {
        card.responses.forEach(response => {
            byDifficulty[card.difficulty][response.type]++;
        });
    });
    const mostMissed = cardHistory
        .filter(card => card.responses.length > 0)
        .map(card => ({
            ...card,
            missCount: card.responses.filter(r => r.type === 'dontKnow').length
        }))
        .filter(card => card.missCount > 0)
        .sort((a, b) => b.missCount - a.missCount)
        .slice(0, 5);
    const mostCorrect = cardHistory
        .filter(card => card.responses.length > 0)
        .map(card => ({
            ...card,
            correctCount: card.responses.filter(r => r.type === 'know').length
        }))
        .filter(card => card.correctCount > 0)
        .sort((a, b) => b.correctCount - a.correctCount)
        .slice(0, 5);
    let html = `
        <div class="report-section">
            <h3><i class="fas fa-chart-pie"></i> Resumo Geral</h3>
            <div class="report-item">
                <span class="report-item-label"><i class="fas fa-user"></i> Você:</span>
                <span class="report-item-value">${userName || 'Não informado'}</span>
            </div>
            <div class="report-item">
                <span class="report-item-label"><i class="fas fa-list-ol"></i> Total:</span>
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
            <h3><i class="fas fa-exclamation-circle"></i> Precisa revisar mais</h3>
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
            <h3><i class="fas fa-star"></i> Você manda bem nisso!</h3>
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
    if (statistics.know + statistics.study + statistics.dontKnow > 0) {
        if (!confirm('Quer mesmo voltar? Você vai perder o progresso dessa sessão.')) {
            return;
        }
    }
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
            showNextCard();
        } else {
            showPreviousCard();
        }
    }
}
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
setInterval(saveProgress, 30000);
window.addEventListener('beforeunload', (e) => {
    if (currentCards.length > 0 && (statistics.know + statistics.study + statistics.dontKnow) > 0) {
        saveProgress();
    }
});
window.addEventListener('DOMContentLoaded', () => {
    if (!userName) {
        const name = prompt('Para começar, digite seu nome:');
        if (name && name.trim()) {
            userName = name.trim();
            localStorage.setItem('userName', userName);
        }
    }
});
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
function loadContentSection(section) {
    const contentBody = document.getElementById('contentBody');
    contentBody.innerHTML = '<p style="text-align: center; color: #666; padding: 40px;">Carregando conteúdo...</p>';
    const content = getStudyContent(section);
    contentBody.innerHTML = content;
    contentBody.scrollTop = 0;
}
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
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.querySelector('.theme-icon');
let isDarkMode = localStorage.getItem('darkMode') === 'true';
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
let spacedRepetitionData = JSON.parse(localStorage.getItem('spacedRepetitionData')) || {};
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
    const card = spacedRepetitionData[cardId];
    const now = Date.now();
    card.lastReview = now;
    card.reviews++;
    const intervals = [1, 3, 7, 14, 30, 60];
    if (performance === 'know') {
        card.correctStreak++;
        if (card.level < 5) {
            card.level++;
        }
    } else if (performance === 'study') {
        card.correctStreak = 0;
    } else {
        card.level = Math.max(0, card.level - 1);
        card.correctStreak = 0;
    }
    const daysToAdd = intervals[card.level];
    card.nextReview = now + (daysToAdd * 24 * 60 * 60 * 1000);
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
// FUNÇÕES PARA QUIZ - ESSENCIAIS
// ============================================

/**
 * Obtém todos os temas disponíveis para uma disciplina
 */
function getAllTopicsForDiscipline(discipline) {
    if (!quizQuestionsData || !quizQuestionsData[discipline]) {
        console.error(`Disciplina "${discipline}" não encontrada em quizQuestionsData`);
        return [];
    }
    
    const topics = Object.keys(quizQuestionsData[discipline]);
    console.log(`Temas encontrados para ${discipline}:`, topics);
    return topics;
}

/**
 * Obtém questões filtradas por temas selecionados
 */
function getQuestionsByTopics(discipline, selectedTopics) {
    if (!quizQuestionsData || !quizQuestionsData[discipline]) {
        console.error(`Disciplina "${discipline}" não encontrada`);
        return [];
    }
    
    let allQuestions = [];
    
    selectedTopics.forEach(topic => {
        if (quizQuestionsData[discipline][topic]) {
            const topicQuestions = quizQuestionsData[discipline][topic];
            allQuestions = allQuestions.concat(topicQuestions);
        } else {
            console.warn(`Tema "${topic}" não encontrado na disciplina "${discipline}"`);
        }
    });
    
    console.log(`Total de questões encontradas: ${allQuestions.length}`);
    return allQuestions;
}

/**
 * Filtra questões por dificuldade
 */
function getQuestionsByDifficulty(questions, difficulty) {
    if (difficulty === 'all') {
        return questions;
    }
    
    const difficultyLevel = parseInt(difficulty);
    const filtered = questions.filter(q => q.difficulty === difficultyLevel);
    console.log(`Questões filtradas por dificuldade ${difficulty}: ${filtered.length}`);
    return filtered;
}

/**
 * Embaralha um array (Fisher-Yates shuffle)
 */
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

    // Constante para número de questões por quiz
    const QUESTIONS_PER_QUIZ = 20;

    // Log de inicialização para debug
    console.log('Funções de quiz carregadas');
    console.log('quizQuestionsData disponível:', typeof quizQuestionsData !== 'undefined');
    if (typeof quizQuestionsData !== 'undefined') {
        console.log('Disciplinas disponíveis:', Object.keys(quizQuestionsData));
    }
    
    console.log('=== INICIALIZAÇÃO COMPLETA ===');
});