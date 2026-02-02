let secretNumber;
let attempts = 0;
let minRange = 1;
let maxRange = 100;

const guessInput = document.getElementById('guessInput');
const submitBtn = document.getElementById('submitBtn');
const messageDiv = document.getElementById('message');
const attemptsSpan = document.getElementById('attempts');
const rangeMinSpan = document.getElementById('rangeMin');
const rangeMaxSpan = document.getElementById('rangeMax');
const difficultyBtns = document.querySelectorAll('.difficulty-btn');
const totalGamesSpan = document.getElementById('totalGames');
const bestScoreSpan = document.getElementById('bestScore');

function initGame() {
    secretNumber = Math.floor(Math.random() * (maxRange - minRange + 1)) + minRange;
    attempts = 0;
    gameActive = true;
    currentGameAttempts = [];
    attemptsSpan.textContent = attempts;
    messageDiv.textContent = '';
    guessInput.value = '';
    guessInput.disabled = false;
    submitBtn.disabled = false;
    console.log('Tajné číslo:', secretNumber);
    loadAndDisplayHistory();

}

function makeGuess() {
    if (!gameActive) return;
    const validation = validateInput(guessInput.value);
    
    if (!validation.valid) {
        messageDiv.textContent = validation.message;
        return;
    }
    
    const guess = validation.number;
    attempts++;
    attemptsSpan.textContent = attempts;
    
    if (guess === secretNumber) {
        messageDiv.textContent = `Gratuluju! Uhádl jsi to na ${attempts}. pokus!`;
    } else if (guess > secretNumber) {
        messageDiv.textContent = 'Moc vysoko! Zkus menší číslo.';
    } else {
        messageDiv.textContent = 'Moc nízko! Zkus větší číslo.';
    }
    if (guess === secretNumber) {
    messageDiv.textContent = `🎉 Gratuluju! Uhádl jsi to na ${attempts}. pokus!`;
    gameActive = false;
    guessInput.disabled = true;
    submitBtn.disabled = true;
    saveGameToHistory();
    updateStats();
}
    guessInput.value = '';
}
function validateInput(value) {
    const num = parseInt(value);
    if (isNaN(num)) {
        return { valid: false, message: 'Zadej prosím platné číslo!' };
    }
    if (num < minRange || num > maxRange) {
        return { valid: false, message: `Číslo musí být mezi ${minRange} a ${maxRange}!` };
    }
    return { valid: true, number: num };
}
let gameActive = true;

const resetBtn = document.getElementById('resetBtn');
submitBtn.addEventListener('click', makeGuess);
resetBtn.addEventListener('click', initGame);
guessInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        makeGuess();
    }
});
function changeDifficulty(range) {
    const [min, max] = range.split('-').map(Number);
    minRange = min;
    maxRange = max;
    rangeMinSpan.textContent = min;
    rangeMaxSpan.textContent = max;
    
    difficultyBtns.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    initGame();
}
function saveGameToHistory() {
    const gameHistory = JSON.parse(localStorage.getItem('gameHistory') || '[]');
    const gameData = {
        attempts: attempts,
        range: `${minRange}-${maxRange}`,
        secretNumber: secretNumber,
        date: new Date().toISOString(),
        completed: true,
        attemptsList: currentGameAttempts
    };
    gameHistory.push(gameData);
    localStorage.setItem('gameHistory', JSON.stringify(gameHistory));
}
function updateStats() {
    const gameHistory = JSON.parse(localStorage.getItem('gameHistory') || '[]');
    const completedGames = gameHistory.filter(game => game.completed);
    
    totalGamesSpan.textContent = completedGames.length;
    
    if (completedGames.length > 0) {
        const bestScore = Math.min(...completedGames.map(game => game.attempts));
        bestScoreSpan.textContent = bestScore;
    }
}
function loadAndDisplayHistory() {
    const gameHistory = JSON.parse(localStorage.getItem('gameHistory') || '[]');
    historyDiv.innerHTML = '';
    
    if (gameHistory.length === 0) {
        historyDiv.innerHTML = '<p>Zatím jsi nehrál žádnou hru.</p>';
        return;
    }
    
    gameHistory.reverse().forEach((game) => {
        const historyItem = document.createElement('div');
        const date = new Date(game.date);
        const dateStr = date.toLocaleDateString('cs-CZ', { 
            day: 'numeric', 
            month: 'numeric', 
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        historyItem.innerHTML = `
            <div>
                <div>${dateStr}</div>
                <div>Rozsah: ${game.range} | Číslo: ${game.secretNumber} | Pokusy: ${game.attempts}</div>
            </div>
        `;
        
        historyDiv.appendChild(historyItem);
    });
}
function loadStats() {
    updateStats();
    loadAndDisplayHistory();
}
difficultyBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const range = e.target.getAttribute('data-range');
        changeDifficulty(range);
    }); 
});

difficultyBtns[1].classList.add('active');
let currentGameAttempts = [];
const historyDiv = document.getElementById('history');
window.addEventListener('load', () => {
    initGame();
    loadStats();
});