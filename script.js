document.addEventListener('DOMContentLoaded', () => {
    // --- Lógica del Memo Test ---
    const memoGame = document.getElementById('memo-game');
    const memoMessage = document.getElementById('memo-message');
    const lsaLetters = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h','i','j','k','l','m','n','ñ','o','p','q','r','s','t','u','v','w','x','y','z']; // Letras para el juego

    let cards = [...lsaLetters, ...lsaLetters];
    let cardsFlipped = [];
    let cardsMatched = [];

    function shuffle(array) {
        array.sort(() => 0.5 - Math.random());
    }

    function createBoard() {
        shuffle(cards);
        memoGame.innerHTML = '';
        cards.forEach((letter, index) => {
            const card = document.createElement('div');
            card.classList.add('memo-card');
            card.dataset.id = index;

            const img = document.createElement('img');
            img.src = `assets/images/lsa/${letter}.png`; // Asegúrate de tener estas imágenes
            card.appendChild(img);

            card.addEventListener('click', flipCard);
            memoGame.appendChild(card);
        });
    }

    function flipCard() {
        const cardId = this.dataset.id;
        if (cardsFlipped.length < 2 && !this.classList.contains('flipped')) {
            this.classList.add('flipped');
            cardsFlipped.push({ id: cardId, letter: cards[cardId], element: this });

            if (cardsFlipped.length === 2) {
                setTimeout(checkForMatch, 800);
            }
        }
    }

    function checkForMatch() {
        const [cardOne, cardTwo] = cardsFlipped;

        if (cardOne.letter === cardTwo.letter) {
            cardOne.element.classList.add('matched');
            cardTwo.element.classList.add('matched');
            cardOne.element.removeEventListener('click', flipCard);
            cardTwo.element.removeEventListener('click', flipCard);
            cardsMatched.push(cardOne.letter);
            memoMessage.textContent = '¡Par encontrado!';
        } else {
            cardOne.element.classList.remove('flipped');
            cardTwo.element.classList.remove('flipped');
            memoMessage.textContent = 'Intenta de nuevo...';
        }

        cardsFlipped = [];

        if (cardsMatched.length === lsaLetters.length) {
            memoMessage.textContent = '¡Felicidades, ganaste el Memo Test!';
            setTimeout(createBoard, 2000); // Reiniciar el juego
        }
    }

    createBoard();

    // --- Lógica del Ahorcado ---
    const words = ['casa', 'perro', 'gato', 'libro', 'luna','escuela','chile','argentina','alemania','futbol','basquet','silla','mesa']; // Palabras para adivinar
    const hangmanGame = document.getElementById('hangman-game');
    const wordContainer = document.getElementById('word-container');
    const hangImage = document.getElementById('hang-image');
    const keyboard = document.getElementById('keyboard');
    const hangmanMessage = document.getElementById('hangman-message');
    const resetButton = document.getElementById('reset-hangman');

    let chosenWord = '';
    let guessedLetters = [];
    let mistakes = 0;
    const maxMistakes = 6;

    function createKeyboard() {
        keyboard.innerHTML = '';
        'abcdefghijklmnopqrstuvwxyz'.split('').forEach(letter => {
            const button = document.createElement('button');
            button.textContent = letter.toUpperCase();
            button.addEventListener('click', () => handleGuess(letter));
            keyboard.appendChild(button);
        });
    }

    function startGame() {
        resetButton.style.display = 'none';
        mistakes = 0;
        guessedLetters = [];
        hangmanMessage.textContent = '';
        chosenWord = words[Math.floor(Math.random() * words.length)];
        hangImage.style.backgroundImage = `url('assets/images/hangman/${mistakes}.png')`;

        updateWordDisplay();
        createKeyboard();
    }

function updateWordDisplay() {
    wordContainer.innerHTML = '';
    chosenWord.split('').forEach(letter => {
        const letterDiv = document.createElement('div');
        letterDiv.classList.add('word-letter');

        const img = document.createElement('img');
        img.src = `assets/images/lsa/${letter}.png`;
        img.alt = `Seña de la letra ${letter}`;
        
        // La imagen se oculta si la letra no ha sido adivinada
        if (guessedLetters.includes(letter)) {
            img.style.opacity = '1';
        } else {
            img.style.opacity = '0';
        }

        letterDiv.appendChild(img);
        wordContainer.appendChild(letterDiv);
    });
}

function handleGuess(letter) {
    if (guessedLetters.includes(letter)) return;

    guessedLetters.push(letter);
    const letterButton = [...keyboard.children].find(btn => btn.textContent === letter.toUpperCase());
    letterButton.disabled = true;
    letterButton.classList.add('disabled');

    if (chosenWord.includes(letter)) {
        // Actualiza el display para mostrar la imagen de la seña
        updateWordDisplay(); 
        checkWin();
    } else {
        mistakes++;
        hangImage.style.backgroundImage = `url('assets/images/hangman/${mistakes}.png')`;
        checkLoss();
    }
}
    function checkWin() {
        const wordDisplay = wordContainer.textContent.replace(/ /g, '');
        if (wordDisplay === chosenWord.toUpperCase()) {
            hangmanMessage.textContent = '¡Felicidades, ganaste!';
            disableKeyboard();
            resetButton.style.display = 'block';
        }
    }

    function checkLoss() {
        if (mistakes >= maxMistakes) {
            hangmanMessage.textContent = `¡Perdiste! La palabra era: ${chosenWord.toUpperCase()}`;
            disableKeyboard();
            resetButton.style.display = 'block';
        }
    }

    function disableKeyboard() {
        [...keyboard.children].forEach(button => button.disabled = true);
    }
    
    resetButton.addEventListener('click', startGame);

    startGame();
});