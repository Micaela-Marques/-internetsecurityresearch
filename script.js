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

let currentQuestion = 0;
let answers = [];
let score = 0;

// DOM elements
const landingPage = document.getElementById('landing-page');
const surveyContainer = document.getElementById('survey-container');
const resultsContainer = document.getElementById('results-container');
const startBtn = document.getElementById('start-survey-btn');
const questionCard = document.getElementById('question-card');
const progressPercent = document.getElementById('progress-percent');
const restartBtn = document.getElementById('restart-btn');

// Start survey
startBtn.addEventListener('click', () => {
    landingPage.classList.add('hidden');
    surveyContainer.classList.remove('hidden');
    showQuestion();
});

// Restart survey
restartBtn.addEventListener('click', () => {
    currentQuestion = 0;
    answers = [];
    score = 0;
    
    resultsContainer.classList.add('hidden');
    surveyContainer.classList.remove('hidden');
    showQuestion();
});

function showQuestion() {
    // Update progress
    progressPercent.textContent = `${Math.round((currentQuestion / questions.length) * 100)}%`;
    
    // Create question card
    const questionNumber = currentQuestion + 1;
    questionCard.innerHTML = `
        <div class="question-header">
            <div class="question-number">${questionNumber}</div>
            <div class="question-text">${questions[currentQuestion]}</div>
        </div>
        <div class="answer-buttons">
            <button class="answer-btn" data-answer="true">Sim</button>
            <button class="answer-btn" data-answer="false">Não</button>
        </div>
    `;
    
    // Add event listeners to buttons
    const buttons = questionCard.querySelectorAll('.answer-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Select the button
            buttons.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            
            // Store answer
            const answer = btn.dataset.answer === 'true';
            answers.push(answer);
            
            // Move to next question after a short delay
            setTimeout(() => {
                currentQuestion++;
                
                if (currentQuestion < questions.length) {
                    showQuestion();
                } else {
                    showResults();
                }
            }, 300);
        });
    });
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
    } else {
        shieldIcon.className = 'result-shield-icon red';
    }
}

function updateProtectionCircle() {
    const circlePercent = document.getElementById('circle-percent');
    circlePercent.textContent = `${score}%`;
    
    const circle = document.querySelector('.protection-circle');
    
    // Create circular progress SVG
    const radius = 85;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;
    
    // Choose color based on score
    let color = '#10b981'; // green
    if (score >= 70) {
        color = '#10b981'; // green
    } else if (score >= 50) {
        color = '#f59e0b'; // yellow
    } else {
        color = '#ef4444'; // red
    }
    
    circle.innerHTML = `
        <svg width="180" height="180" viewBox="0 0 180 180" style="position: absolute; top: 0; left: 0;">
            <circle
                cx="90"
                cy="90"
                r="${radius}"
                fill="none"
                stroke="#e5e7eb"
                stroke-width="12"
            />
            <circle
                cx="90"
                cy="90"
                r="${radius}"
                fill="none"
                stroke="${color}"
                stroke-width="12"
                stroke-dasharray="${circumference}"
                stroke-dashoffset="${offset}"
                stroke-linecap="round"
                transform="rotate(-90 90 90)"
                style="transition: stroke-dashoffset 1s ease;"
            />
        </svg>
        <div class="circle-content" style="position: relative; z-index: 2;">
            <span class="circle-percent">${score}%</span>
            <span class="circle-label">Proteção</span>
        </div>
    `;
}

function displayBarChart() {
    const barChart = document.getElementById('bar-chart');
    
    // Count Sim and Não answers
    let simCount = 0;
    let naoCount = 0;
    
    answers.forEach(answer => {
        if (answer) simCount++;
        else naoCount++;
    });
    
    // Calculate bar heights (max 180px)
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
    
    // Count safe and unsafe answers
    let safeCount = 0;
    let unsafeCount = 0;
    
    for (let i = 0; i < answers.length; i++) {
        if (answers[i] === safeAnswers[i]) {
            safeCount++;
        } else {
            unsafeCount++;
        }
    }
    
    let message = '';
    
    if (safeCount === unsafeCount) {
        // 50% safe, 50% unsafe
        message = 'Você está na média! Seus hábitos de segurança digital precisam de mais atenção em algumas áreas. Revise suas práticas e melhore sua proteção na internet.';
    } else if (safeCount > unsafeCount) {
        // Majority safe
        message = 'Parabéns! Sua pontuação indica um bom nível de atenção e cuidado ao navegar e usar a internet. Mantenha-se atualizado(a) e continue com seus bons hábitos de segurança.';
    } else {
        // Majority unsafe
        message = 'Seu nível de atenção é bom! Sua pontuação indica que você está no caminho certo. Lembre-se, o cuidado constante é essencial para a sua segurança digital. Continue atento(a) às dicas de proteção.';
    }
    
    feedbackDiv.innerHTML = `<div class="feedback-text">${message}</div>`;
}

