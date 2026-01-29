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
    attemptsSpan.textContent = attempts;
    messageDiv.textContent = '';
    guessInput.value = '';
    console.log('Tajné číslo:', secretNumber);
}

function makeGuess() {
    const guess = parseInt(guessInput.value);
    attempts++;
    attemptsSpan.textContent = attempts;
    
    if (guess === secretNumber) {
        messageDiv.textContent = `Gratuluju! Uhádl jsi to na ${attempts}. pokus!`;
    } else if (guess > secretNumber) {
        messageDiv.textContent = 'Moc vysoko! Zkus menší číslo.';
    } else {
        messageDiv.textContent = 'Moc nízko! Zkus větší číslo.';
    }
    
    guessInput.value = '';
}

submitBtn.addEventListener('click', makeGuess);

initGame();