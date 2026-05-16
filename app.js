// Estado da aplicação
let userName = localStorage.getItem('userName') || '';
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

// Elementos DOM
const topicSelection = document.getElementById('topicSelection');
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
            <p style="margin: 0 0 10px 0; font-weight: bold; color: #856404;">📱 Dica para tirar print no celular:</p>
            <p style="margin: 0 0 15px 0; color: #856404; font-size: 14px;">Role a tela para ver todo o relatório, depois tire um print (screenshot) da tela para salvar o relatório completo.</p>
            <button onclick="exportReport()" style="width: 100%; padding: 12px; background: #2e7d32; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: bold; font-size: 16px;">
                📥 Exportar Relatório (TXT)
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

// Adicionar informações de atalhos de teclado
console.log(`
Atalhos de Teclado:
← → : Navegar entre cards
Espaço: Virar card
1: Marcar como "Sei"
2: Marcar como "Revisar"
3: Marcar como "Não Sei"
R: Ver relatório detalhado
ESC: Fechar modal
`);



// Verificar e solicitar nome do usuário ao carregar
window.addEventListener('DOMContentLoaded', () => {
    if (!userName) {
        const name = prompt('Olá! Para começar, digite seu nome:');
        if (name && name.trim()) {
            userName = name.trim();
            localStorage.setItem('userName', userName);
            updateWelcomeMessage();
        }
    } else {
        updateWelcomeMessage();
    }
});

// Atualizar mensagem de boas-vindas
function updateWelcomeMessage() {
    const welcomeMsg = document.getElementById('welcomeMessage');
    if (welcomeMsg && userName) {
        welcomeMsg.textContent = `Olá, ${userName}! Pronto para estudar?`;
    }
}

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
    text += `Continue estudando! Bons estudos, ${userName}!\n`;
    
    return text;
}
