
const flipSound = new Audio("freesound_community-flipcard-91468.mp3");
flipSound.volume = 0.2;

const correctSound = new Audio("certo_B0r5R3N.mp3");
correctSound.volume = 0.2;

const wrongSound = new Audio("wrong_5_mSf2AE4.mp3");
wrongSound.volume = 0.1;


const startScreen = document.getElementById("startScreen");

const game = document.getElementById("game");

const memoryScreen = document.getElementById("memoryScreen");


const quizBtn = document.getElementById("quizBtn");

const memoryBtn = document.getElementById("memoryBtn");


const questionEl = document.getElementById("question");

const answersEl = document.getElementById("answers");

const scoreEl = document.getElementById("score");

const carEl = document.getElementById("car");

const progressBar = document.getElementById("progressBar");

const quizBack = document.getElementById("quizBack");


const board = document.querySelector(".game-board");

const memoryRestart = document.getElementById("memoryRestart");

const memoryBack = document.getElementById("memoryBack");


const questions = [
{
    question: "O que é o Maio Amarelo?",
    answers: [
        { text: "Campanha de trânsito seguro", correct: true },
        { text: "Feriado nacional", correct: false },
        { text: "Evento de carros esportivos", correct: false },
        { text: "Promoção de combustível", correct: false }
    ]
},
{
    question: "Qual o principal objetivo do Maio Amarelo?",
    answers: [
        { text: "Reduzir acidentes de trânsito", correct: true },
        { text: "Aumentar o número de carros", correct: false },
        { text: "Vender mais veículos", correct: false },
        { text: "Incentivar corridas", correct: false }
    ]
},
{
    question: "O uso do cinto de segurança é:",
    answers: [
        { text: "Opcional em trajetos curtos", correct: false },
        { text: "Obrigatório sempre", correct: true },
        { text: "Só para o motorista", correct: false },
        { text: "Apenas em rodovias", correct: false }
    ]
},
{
    question: "Dirigir usando celular é:",
    answers: [
        { text: "Permitido se for rápido", correct: false },
        { text: "Proibido e perigoso", correct: true },
        { text: "Permitido no trânsito parado", correct: false },
        { text: "Seguro com uma mão", correct: false }
    ]
},
{
    question: "Beber e dirigir:",
    answers: [
        { text: "É permitido em pequenas quantidades", correct: false },
        { text: "É proibido e causa acidentes", correct: true },
        { text: "Só é proibido à noite", correct: false },
        { text: "Não afeta a direção", correct: false }
    ]
},
{
    question: "A faixa de pedestre serve para:",
    answers: [
        { text: "Estacionar rápido", correct: false },
        { text: "Garantir a travessia segura", correct: true },
        { text: "Acelerar o trânsito", correct: false },
        { text: "Passar de bicicleta rápido", correct: false }
    ]
},
{
    question: "O capacete para motociclistas é:",
    answers: [
        { text: "Opcional", correct: false },
        { text: "Obrigatório e salva vidas", correct: true },
        { text: "Só para viagens longas", correct: false },
        { text: "Apenas para iniciantes", correct: false }
    ]
},
{
    question: "Respeitar o limite de velocidade:",
    answers: [
        { text: "Evita acidentes", correct: true },
        { text: "Aumenta o risco", correct: false },
        { text: "Não faz diferença", correct: false },
        { text: "Só importa na rodovia", correct: false }
    ]
},
{
    question: "A cor amarela no trânsito significa:",
    answers: [
        { text: "Acelerar", correct: false },
        { text: "Atenção", correct: true },
        { text: "Parar", correct: false },
        { text: "Livre", correct: false }
    ]
},
{
    question: "O pedestre deve:",
    answers: [
        { text: "Atravessar em qualquer lugar", correct: false },
        { text: "Usar a faixa de pedestre", correct: true },
        { text: "Correr entre carros", correct: false },
        { text: "Ignorar sinais", correct: false }
    ]
}
];


let currentQuestionIndex = 0;

let score = 0;


const icons = [
    "🚦","🛑","🚗","🏍️",
    "🚸","🚧","🚨","🅿️"
];

let cards = [...icons, ...icons];

let firstCard = null;

let secondCard = null;

let lockBoard = false;


quizBtn.onclick = () => {

    startScreen.classList.add("hidden");

    game.classList.remove("hidden");

    startQuiz();
};

memoryBtn.onclick = () => {

    startScreen.classList.add("hidden");

    memoryScreen.classList.remove("hidden");

    createBoard();
};


quizBack.onclick = () => {

    game.classList.add("hidden");

    startScreen.classList.remove("hidden");
};


memoryBack.onclick = () => {

    memoryScreen.classList.add("hidden");

    startScreen.classList.remove("hidden");
};


memoryRestart.onclick = () => {

    resetGame();

    createBoard();
};


function shuffleArray(array){

    for(let i = array.length - 1; i > 0; i--){

        let j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] = [array[j], array[i]];
    }
}

function startQuiz(){

    currentQuestionIndex = 0;

    score = 0;

    shuffleArray(questions);

    updateScore();

    updateProgress();

    showQuestion();
}

function updateScore(){

    scoreEl.innerText = `Pontuação: ${score}`;
}

function showQuestion(){

    answersEl.innerHTML = "";

    const current = questions[currentQuestionIndex];

    questionEl.innerText = current.question;

    const shuffledAnswers = [...current.answers];

    shuffleArray(shuffledAnswers);

    shuffledAnswers.forEach(answer => {

        const btn = document.createElement("button");

        btn.innerText = answer.text;

        btn.classList.add("btn");

        if(answer.correct){

            btn.dataset.correct = true;
        }

        btn.onclick = selectAnswer;

        answersEl.appendChild(btn);
    });
}

function selectAnswer(e){

    const btn = e.target;

    const correct = btn.dataset.correct === "true";

    if(correct){

        btn.classList.add("correct");

        score++;

        updateScore();

        correctSound.currentTime = 0;

        correctSound.play();

    }else{

        btn.classList.add("wrong");

        wrongSound.currentTime = 0;

        wrongSound.play();
    }

    Array.from(answersEl.children).forEach(b => {

        if(b.dataset.correct === "true"){

            b.classList.add("correct");
        }

        b.disabled = true;
    });

    setTimeout(() => {

        currentQuestionIndex++;

        updateProgress();

        if(currentQuestionIndex < questions.length){

            showQuestion();

        }else{

            questionEl.innerText = "🎉 Você concluiu o Quiz!";

            answersEl.innerHTML = `
                <p>Sua pontuação foi ${score}/${questions.length}</p>

                <button id="restartQuiz" class="btn">
                    🔄 Recomeçar
                </button>
            `;

            document.getElementById("restartQuiz").onclick = () => {

                startQuiz();

                carEl.style.left = "calc(100% - 20px)";

                progressBar.style.width = "0%";
            };
        }

    }, 800);
}

function updateProgress(){

    let progress = (currentQuestionIndex / questions.length) * 100;

    carEl.style.left = `calc(${100 - progress}% - 20px)`;

    progressBar.style.width = progress + "%";
}


function shuffle(array){

    return array.sort(() => Math.random() - 0.5);
}

function createBoard(){

    board.innerHTML = "";

    cards = shuffle(cards);

    cards.forEach(icon => {

        const card = document.createElement("div");

        card.classList.add("card");

        card.innerHTML = `
            <div class="card-inner">

                <div class="card-front"></div>

                <div class="card-back">
                    ${icon}
                </div>

            </div>
        `;

        card.dataset.icon = icon;

        card.addEventListener("click", flipCard);

        board.appendChild(card);
    });
}

function flipCard(){

    if(lockBoard) return;

    if(this === firstCard || this.classList.contains("flipped")) return;

    this.classList.add("flipped");

    flipSound.currentTime = 0;

    flipSound.play();

    if(!firstCard){

        firstCard = this;

        return;
    }

    secondCard = this;

    checkMatch();
}

function checkMatch(){

    let isMatch = firstCard.dataset.icon === secondCard.dataset.icon;

    if(isMatch){

        firstCard.style.pointerEvents = "none";

        secondCard.style.pointerEvents = "none";

        resetTurn();

        checkWin();

    }else{

        lockBoard = true;

        setTimeout(() => {

            firstCard.classList.remove("flipped");

            secondCard.classList.remove("flipped");

            resetTurn();

        }, 800);
    }
}

function resetTurn(){

    [firstCard, secondCard] = [null, null];

    lockBoard = false;
}

function resetGame(){

    firstCard = null;

    secondCard = null;

    lockBoard = false;
}

function checkWin(){

    const flippedCards =
    document.querySelectorAll(".card.flipped");

    if(flippedCards.length === cards.length){

        setTimeout(() => {

            alert("🎉 Você venceu o jogo da memória!");

        }, 500);
    }
}