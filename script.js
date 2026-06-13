/* ==============================================
   JOGO DE TERROR PSICOLÓGICO - LÓGICA (script.js)
   ==============================================
   Este arquivo controla toda a lógica do jogo.
   Está dividido em seções:
   1. Array de Perguntas (dados)
   2. Variáveis de Estado
   3. Referências ao DOM
   4. Funções Principais
   5. Event Listeners (ouvintes de eventos)
   ============================================== */

// ==============================================
// 1. ARRAY DE PERGUNTAS
// ==============================================
// Todas as perguntas ficam aqui. Para adicionar
// ou remover perguntas, basta editar este array.
// A ÚLTIMA pergunta do array é tratada de forma
// especial (mostra input em vez de botões).

const questions = [
  "você está tendo um bom dia?",
  "você tem trabalhado ultimamente?",
  "olhe em volta por um momento.",
  "há familiares seus por perto?",
  "vocês sabe onde eles estão?",
  "você possui ansiedade ou algo do tipo?",
  "você alguma vez já questionou sua própria existencia?",
  "você acredita em Deus?",
  "você respondeu a pergunta anterior com honestidade?",
  "você tem certeza?",
  "você se sente seguro em sua casa?",
  "se as luzes se apagassem de repente, você ficaria assustado?",
  "você possui acesso a internet?",
  "existe alguém que você odeia?",
  "se você sumisse de repente, alguém notaria a sua ausência?",
  "você está sozinho em casa?",
  "se você gritasse agora, alguém ouviria?",
  "você conhece a pessoa atrás de você?",
  "você está sozinho?",
  "tome um tempo pra relaxar.",
  "você está relaxado?",
  "a vida tem um sentido?",
  "você sabe quem você realmente é?",
  "você sabe o que está acontecendo?",
  "se você soubesse a verdade universal que rege toda a sua existência, sua mente entraria em colapso?",
  "olhe para sua porta.",
  "faça silêncio.",
  "qual é o meu nome?",
];

// ==============================================
// 2. VARIÁVEIS DE ESTADO
// ==============================================
// currentIndex: controla qual pergunta está
// sendo exibida (começa em 0, vai até 27).

let currentIndex = 0;

// Timer para auto-avanço em perguntas de "instrução"
// (perguntas que não pedem sim/não, apenas pedem uma ação)
let autoAdvanceTimer = null;

// Índices das perguntas que são instruções (sem sim/não).
// O jogador apenas lê e espera 5 segundos.
const statementQuestions = [2, 20, 26, 27];

// ==============================================
// 3. REFERÊNCIAS AO DOM
// ==============================================
// Buscamos os elementos HTML uma única vez e
// guardamos em variáveis (performance e clareza).

const startScreen = document.getElementById("start-screen");
const gameContainer = document.getElementById("game-container");
const questionText = document.getElementById("question-text");
const buttonsContainer = document.getElementById("buttons-container");
const inputContainer = document.getElementById("input-container");
const nameInput = document.getElementById("name-input");
const questionCounter = document.getElementById("question-counter");
const finalScreen = document.getElementById("final-screen");
const btnYes = document.getElementById("btn-yes");
const btnNo = document.getElementById("btn-no");
const startBtn = document.getElementById("start-btn");

// ==============================================
// 4. FUNÇÕES PRINCIPAIS
// ==============================================

/**
 * startGame()
 * -----------
 * Esconde a tela inicial e mostra o container do jogo.
 * Em seguida, exibe a primeira pergunta.
 */
function startGame() {
  // Esconde a tela inicial com um fade out
  startScreen.style.opacity = "0";
  startScreen.style.transition = "opacity 0.8s ease";

  // Após a animação de fade, troca os displays
  setTimeout(function () {
    startScreen.style.display = "none";
    gameContainer.style.display = "flex";
    // Mostra a primeira pergunta
    showQuestion();
  }, 800);
}

/**
 * showQuestion()
 * --------------
 * Exibe a pergunta atual (questions[currentIndex]).
 *
 * LÓGICA PRINCIPAL:
 * - Se NÃO é a última pergunta → mostra botões SIM/NÃO
 * - Se É a última pergunta → esconde botões, mostra input
 *
 * A transição é feita com fade out → troca texto → fade in.
 */
function showQuestion() {
  // 1. Fade out do texto atual
  questionText.classList.remove("visible");

  // 2. Após o fade out (600ms), troca o conteúdo
  setTimeout(function () {
    // Atualiza o texto da pergunta
    questionText.textContent = questions[currentIndex];

    // Atualiza o contador (ex: "5 / 28")
    questionCounter.textContent = currentIndex + 1 + " / " + questions.length;

    // 3. Cancela qualquer timer de auto-avanço anterior
    if (autoAdvanceTimer) {
      clearTimeout(autoAdvanceTimer);
      autoAdvanceTimer = null;
    }

    // 4. Verifica o tipo de pergunta
    if (currentIndex === questions.length - 1) {
      // --- ÚLTIMA PERGUNTA ---
      // Esconde os botões SIM/NÃO
      buttonsContainer.style.display = "none";
      // Mostra o campo de input
      inputContainer.style.display = "flex";
      // Foca automaticamente no input
      setTimeout(function () {
        nameInput.focus();
      }, 700);
    } else if (statementQuestions.indexOf(currentIndex) !== -1) {
      // --- PERGUNTA DE INSTRUÇÃO (sem sim/não) ---
      // Esconde os botões SIM/NÃO
      buttonsContainer.style.display = "none";
      // Garante que o input está escondido
      inputContainer.style.display = "none";
      // Auto-avança após 5 segundos
      autoAdvanceTimer = setTimeout(function () {
        autoAdvanceTimer = null;
        nextQuestion();
      }, 5000);
    } else {
      // --- PERGUNTAS NORMAIS ---
      // Garante que os botões estão visíveis
      buttonsContainer.style.display = "flex";
      // Garante que o input está escondido
      inputContainer.style.display = "none";
    }

    // 5. Fade in do novo texto
    questionText.classList.add("visible");

    // 6. Efeitos de atmosfera em perguntas específicas
    applyAtmosphereEffects();
  }, 600);
}

/**
 * nextQuestion()
 * --------------
 * Avança para a próxima pergunta.
 * Chamada quando o usuário clica SIM ou NÃO.
 * Se já estiver na última, não faz nada.
 */
function nextQuestion() {
  // Só avança se ainda não chegou na última pergunta
  if (currentIndex < questions.length - 1) {
    currentIndex++;
    showQuestion();
  }
}

/**
 * checkAnswer()
 * -------------
 * Verifica se o texto digitado no input é "CATRIEL".
 * A comparação é insensível a maiúsculas/minúsculas
 * usando .toLowerCase() (converte tudo para minúsculo).
 */
function checkAnswer() {
  // Pega o valor digitado e remove espaços extras
  var typed = nameInput.value.trim().toLowerCase();

  // Compara com "catriel" (tudo em minúsculo)
  if (typed === "catriel") {
    showFinalScreen();
  }
}

/**
 * showFinalScreen()
 * -----------------
 * Exibe a tela final assustadora.
 * Sequência de eventos:
 * 1. Flash vermelho rápido
 * 2. Esconde o jogo
 * 3. Mostra a mensagem final com glitch
 */
function showFinalScreen() {
  // 1. Aplica um flash vermelho no body
  document.body.classList.add("red-flash");

  // 2. Tremor na tela
  document.body.classList.add("shake");

  // 3. Após o flash, mostra a tela final
  setTimeout(function () {
    // Esconde o container do jogo e o contador
    gameContainer.style.display = "none";
    questionCounter.style.display = "none";

    // Mostra a tela final
    finalScreen.style.display = "flex";

    // Remove os efeitos do body
    document.body.classList.remove("red-flash");
    document.body.classList.remove("shake");
  }, 500);
}

/**
 * applyAtmosphereEffects()
 * ------------------------
 * Aplica efeitos visuais especiais em certas
 * perguntas para aumentar a tensão progressivamente.
 *
 * Quanto mais avançado no jogo, mais tenso fica:
 * - A cor do texto muda sutilmente
 * - Screen shake em perguntas-chave
 * - O background escurece ou pisca
 */
function applyAtmosphereEffects() {
  // Perguntas que causam screen shake (índices)
  var shakeQuestions = [14, 17, 18, 25, 26];

  // Verifica se a pergunta atual está na lista de shake
  if (shakeQuestions.indexOf(currentIndex) !== -1) {
    document.body.classList.add("shake");
    // Remove o shake após a animação terminar
    setTimeout(function () {
      document.body.classList.remove("shake");
    }, 400);
  }

  // A partir da pergunta 15, texto fica mais escuro/ameaçador
  if (currentIndex >= 15) {
    questionText.style.color = "#999";
  }
  // A partir da 20, fica ainda mais
  if (currentIndex >= 20) {
    questionText.style.color = "#777";
  }
  // A partir da 25, cor avermelhada
  if (currentIndex >= 25) {
    questionText.style.color = "#8b3a3a";
  }

  // Na pergunta "olhe para sua porta", flash vermelho
  if (currentIndex === 25) {
    document.body.classList.add("red-flash");
    setTimeout(function () {
      document.body.classList.remove("red-flash");
    }, 500);
  }
}

// ==============================================
// 5. EVENT LISTENERS (Ouvintes de Eventos)
// ==============================================

// Botão INICIAR → começa o jogo
startBtn.addEventListener("click", startGame);

// Botão SIM → próxima pergunta
btnYes.addEventListener("click", nextQuestion);

// Botão NÃO → próxima pergunta (mesmo efeito)
btnNo.addEventListener("click", nextQuestion);

// Campo de input → verifica a cada tecla digitada
// O evento 'input' dispara sempre que o valor muda
nameInput.addEventListener("input", checkAnswer);
