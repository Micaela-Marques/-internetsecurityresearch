// Survey data
const questions = [
    "Você já recebeu uma mensagem suspeita na internet?",
    "Você usa a mesma senha em todas as suas contas?",
    "Você costuma clicar em links que chegam por mensagem?",
    "Você já contou sua senha para alguém?",
    "Você sabe o que é uma senha forte?",
    "Você verifica se o site é seguro antes de colocar seus dados?",
    "Você já foi enganado(a) por uma mensagem falsa?",
    "Você tem a autenticação de dois fatores (2FA) ativada em contas importantes?",
    "Você realiza backups regulares de arquivos importantes?",
    "Você aceita todas as permissões que um novo aplicativo solicita sem ler?"
];

// Safe answers: true means "Sim" is safe, false means "Não" is safe
const safeAnswers = [
    false,  // Q1: Não is safe (haven't received suspicious messages)
    false,  // Q2: Não is safe (don't reuse passwords)
    false,  // Q3: Não is safe (don't click suspicious links)
    false,  // Q4: Não is safe (haven't shared passwords)
    true,   // Q5: Sim is safe (know what strong password is)
    true,   // Q6: Sim is safe (verify site security)
    false,  // Q7: Não is safe (haven't been scammed)
    true,   // Q8: Sim is safe (has 2FA enabled)
    true,   // Q9: Sim is safe (makes backups)
    false   // Q10: Não is safe (reads app permissions)
];

let answers = [];
let score = 0;

// DOM elements
const landingPage = document.getElementById('landing-page');
const surveyContainer = document.getElementById('survey-container');
const resultsContainer = document.getElementById('results-container');
const startBtn = document.getElementById('start-survey-btn');
const backBtn = document.getElementById('back-to-landing-btn');
const questionsList = document.getElementById('questions-list');
const progressPercent = document.getElementById('progress-percent');
const restartBtn = document.getElementById('restart-btn');
const submitButton = document.getElementById('submit-button');

// Start survey
startBtn.addEventListener('click', () => {
    landingPage.classList.add('hidden');
    surveyContainer.classList.remove('hidden');
    showAllQuestions();
});

// Back to landing page
backBtn.addEventListener('click', () => {
    surveyContainer.classList.add('hidden');
    landingPage.classList.remove('hidden');
    // Reset survey state
    answers = [];
    score = 0;
});

// Restart survey
restartBtn.addEventListener('click', () => {
    answers = [];
    score = 0;
    
    resultsContainer.classList.add('hidden');
    surveyContainer.classList.remove('hidden');
    showAllQuestions();
});

// Submit button click
submitButton.addEventListener('click', () => {
    showResults();
});

function showAllQuestions() {
    // Reset answers array
    answers = new Array(questions.length).fill(null);
    
    // Create all question cards
    questionsList.innerHTML = questions.map((question, index) => `
        <div class="question-card" data-question-index="${index}">
            <div class="question-header">
                <div class="question-number">${index + 1}</div>
                <div class="question-text">${question}</div>
            </div>
            <div class="answer-buttons">
                <button class="answer-btn" data-question="${index}" data-answer="true">Sim</button>
                <button class="answer-btn" data-question="${index}" data-answer="false">Não</button>
            </div>
        </div>
    `).join('');
    
    // Add event listeners to all buttons
    const buttons = questionsList.querySelectorAll('.answer-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const questionIndex = parseInt(btn.dataset.question);
            const answer = btn.dataset.answer === 'true';
            
            // Update answer
            answers[questionIndex] = answer;
            
            // Update selected state for this question
            const card = btn.closest('.question-card');
            const cardButtons = card.querySelectorAll('.answer-btn');
            cardButtons.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            
            // Update progress
            updateProgress();
            
            // Check if all questions are answered
            checkAllAnswered();
        });
    });
    
    // Initial progress update
    updateProgress();
    checkAllAnswered();
}

function updateProgress() {
    const answeredCount = answers.filter(a => a !== null).length;
    const progress = Math.round((answeredCount / questions.length) * 100);
    progressPercent.textContent = `${progress}%`;
}

function checkAllAnswered() {
    const allAnswered = answers.every(a => a !== null && a !== undefined);
    submitButton.disabled = !allAnswered;
}

function showResults() {
    surveyContainer.classList.add('hidden');
    resultsContainer.classList.remove('hidden');
    
    // Calculate score
    calculateScore();
    
    // Display results
    displayResults();
}

function calculateScore() {
    score = 0;
    for (let i = 0; i < answers.length; i++) {
        if (answers[i] === safeAnswers[i]) {
            score += 10;
        }
    }
}

function displayResults() {
    // Update protection circle
    updateProtectionCircle();
    
    // Display bar chart
    displayBarChart();
    
    // Display feedback message
    displayFeedbackMessage();
    
    // Update shield icon color based on score
    const shieldIcon = document.querySelector('.result-shield-icon');
    if (score >= 70) {
        shieldIcon.className = 'result-shield-icon green';
    } else if (score >= 50) {
        shieldIcon.className = 'result-shield-icon yellow';
    } else if (score >= 30) {
        shieldIcon.className = 'result-shield-icon orange';
    } else {
        shieldIcon.className = 'result-shield-icon red';
    }
}

// ✅ NOVA VERSÃO — corrigida e animada
function updateProtectionCircle() {
    const circleContainer = document.querySelector('.protection-circle');
    if (!circleContainer) return;

    const radius = 85;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;

    // Escolher cor conforme pontuação
    let color = '#ef4444'; // vermelho
    if (score >= 70) color = '#10b981'; // verde
    else if (score >= 50) color = '#f59e0b'; // amarelo
    else if (score >= 30) color = '#f97316'; // laranja

    // Limpa o conteúdo anterior (força re-render)
    circleContainer.innerHTML = '';

    // Cria SVG base
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '180');
    svg.setAttribute('height', '180');
    svg.setAttribute('viewBox', '0 0 180 180');
    svg.style.position = 'absolute';
    svg.style.top = '0';
    svg.style.left = '0';

    // Círculo de fundo (cinza)
    const bgCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    bgCircle.setAttribute('cx', '90');
    bgCircle.setAttribute('cy', '90');
    bgCircle.setAttribute('r', radius);
    bgCircle.setAttribute('fill', 'none');
    bgCircle.setAttribute('stroke', '#e5e7eb');
    bgCircle.setAttribute('stroke-width', '12');
    svg.appendChild(bgCircle);

    // Círculo dinâmico
    const progressCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    progressCircle.setAttribute('cx', '90');
    progressCircle.setAttribute('cy', '90');
    progressCircle.setAttribute('r', radius);
    progressCircle.setAttribute('fill', 'none');
    progressCircle.setAttribute('stroke', color);
    progressCircle.setAttribute('stroke-width', '12');
    progressCircle.setAttribute('stroke-dasharray', circumference);
    progressCircle.setAttribute('stroke-dashoffset', circumference);
    progressCircle.setAttribute('stroke-linecap', 'round');
    progressCircle.setAttribute('transform', 'rotate(-90 90 90)');
    svg.appendChild(progressCircle);

    // Adiciona SVG ao container
    circleContainer.appendChild(svg);

    // Adiciona texto central
    const contentDiv = document.createElement('div');
    contentDiv.classList.add('circle-content');
    contentDiv.style.position = 'relative';
    contentDiv.style.zIndex = '2';
    contentDiv.innerHTML = `
        <span class="circle-percent">${score}%</span>
        <span class="circle-label">Proteção</span>
    `;
    circleContainer.appendChild(contentDiv);

    // Força animação suave
    requestAnimationFrame(() => {
        progressCircle.style.transition = 'stroke-dashoffset 1s ease';
        progressCircle.setAttribute('stroke-dashoffset', offset);
    });
}

function displayBarChart() {
    const barChart = document.getElementById('bar-chart');
    
    let simCount = 0;
    let naoCount = 0;
    
    answers.forEach(answer => {
        if (answer) simCount++;
        else naoCount++;
    });
    
    const maxHeight = 180;
    const simHeight = Math.max(20, (simCount / 10) * maxHeight);
    const naoHeight = Math.max(20, (naoCount / 10) * maxHeight);
    
    barChart.innerHTML = `
        <div class="bar-item">
            <div class="bar-value">${simCount}</div>
            <div class="bar" style="height: ${simHeight}px;"></div>
            <div class="bar-label">Sim</div>
        </div>
        <div class="bar-item">
            <div class="bar-value">${naoCount}</div>
            <div class="bar" style="height: ${naoHeight}px; background: linear-gradient(180deg, #764ba2 0%, #667eea 100%);"></div>
            <div class="bar-label">Não</div>
        </div>
    `;
}

function displayFeedbackMessage() {
    const feedbackDiv = document.getElementById('feedback-message');
    
    let message = '';
    let level = '';
    
    if (score < 30) {
        level = 'Ruim';
        message = 'Seus hábitos de segurança digital precisam de atenção imediata. Você está exposto a riscos significativos na internet. É crucial que você comece a adotar práticas mais seguras imediatamente.';
    } else if (score >= 30 && score < 40) {
        level = 'Atenção';
        message = 'Você precisa prestar mais atenção aos seus hábitos de segurança digital. Sua exposição a riscos é moderada. Considere revisar suas práticas e implementar medidas de proteção mais robustas.';
    } else if (score >= 40 && score < 50) {
        level = 'Razoável';
        message = 'Seu nível de segurança é razoável, mas ainda há espaço para melhorias. Algumas áreas precisam de mais atenção. Continue trabalhando para fortalecer sua proteção digital.';
    } else if (score >= 50 && score < 70) {
        level = 'Bom';
        message = 'Seu nível de atenção à segurança digital é bom! Você demonstra conscientização, mas ainda pode melhorar em algumas práticas. Continue com seus bons hábitos e procure sempre estar atualizado sobre as melhores práticas de segurança.';
    } else if (score >= 70 && score < 100) {
        level = 'Muito Bom';
        message = 'Parabéns! Você demonstra um excelente nível de atenção e cuidado com sua segurança digital. Mantenha-se atualizado(a) e continue com seus bons hábitos de proteção.';
    } else {
        level = 'Excelente';
        message = 'Excelente! Você está exemplar em seus hábitos de segurança digital. Você compreende os riscos e toma as precauções necessárias. Continue mantendo esse nível de proteção!';
    }
    
    feedbackDiv.innerHTML = `
        <div class="feedback-level">Nível de Proteção: <strong>${level}</strong></div>
        <div class="feedback-text">${message}</div>
    `;
}
