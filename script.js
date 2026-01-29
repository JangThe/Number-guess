let secretNumber;
let attempts = 0;
let minRange = 1;
let maxRange = 100;

const guessInput = document.getElementById('guessInput');
const submitBtn = document.getElementById('submitBtn');
const messageDiv = document.getElementById('message');
const attemptsSpan = document.getElementById('attempts');

function initGame() {
    secretNumber = Math.floor(Math.random() * (maxRange - minRange + 1)) + minRange;
    attempts = 0;
    gameActive = true;
    attemptsSpan.textContent = attempts;
    messageDiv.textContent = '';
    guessInput.value = '';
    guessInput.disabled = false;
    submitBtn.disabled = false;
    console.log('Tajné číslo:', secretNumber);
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
initGame();