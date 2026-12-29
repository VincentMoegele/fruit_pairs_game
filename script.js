"use strict";

const imagePaths = [
  "./img/erdbeere.jpg",
  "./img/banane.jpg",
  "./img/apfel.jpg",
  "./img/orange.jpg",
  "./img/melone.jpg",
  "./img/traube.jpg",
];
const cardBack = "./img/rueckseite.jpg";

const labelElement = document.getElementById("label");
const playerElement = document.getElementById("playerName");
const roundElement = document.getElementById("roundNumber");
const startButton = document.getElementById("startButton");
const nameElement = document.getElementById("name");
const boardElement = document.getElementById("board");
const resetButton = document.getElementById("resetButton");

const gameState = {
  cardIndices: [],
  moves: [],
  firstCard: null,
  boardLocked: false,
  mismatchTimeout: null,
};

// Gibt eine zufällige ganze Zahl im angegebenen Bereich zurück.
function getRandomInteger(minimum, maximum) {
  const roundedMinimum = Math.ceil(minimum);
  const roundedMaximum = Math.floor(maximum);
  return Math.floor(
    Math.random() * (roundedMaximum - roundedMinimum + 1) + roundedMinimum,
  );
}

// Zählt, wie oft ein Wert im Array vorkommt.
function countOccurrences(values, searchedValue) {
  let count = 0;

  for (const value of values) {
    if (value === searchedValue) {
      count += 1;
    }
  }

  return count;
}

// Erstellt zufällige Kartenwerte mit genau zwei Karten pro Motiv.
function createBoardValues() {
  const cardIndices = [];

  for (let position = 0; position < imagePaths.length * 2; position += 1) {
    let cardIndexFound = false;

    while (!cardIndexFound) {
      const cardIndex = getRandomInteger(0, imagePaths.length - 1);

      if (countOccurrences(cardIndices, cardIndex) < 2) {
        cardIndices.push(cardIndex);
        cardIndexFound = true;
      }
    }
  }

  return cardIndices;
}

// Erstellt eine verdeckte Karte und verbindet sie mit dem Klick-Handler.
function createCard(cardPosition) {
  const cardImage = new Image(100, 100);
  cardImage.src = cardBack;
  cardImage.addEventListener("click", () => {
    handleCardClick(cardImage, cardPosition);
  });
  return cardImage;
}

// Deckt eine Karte auf, prüft das Paar und aktualisiert den Spielzustand.
function handleCardClick(cardImage, cardPosition) {
  if (
    gameState.boardLocked ||
    cardImage.style.pointerEvents === "none" ||
    cardImage === gameState.firstCard?.element
  ) {
    return;
  }

  const fruitIndex = gameState.cardIndices[cardPosition];
  cardImage.src = imagePaths[fruitIndex];

  const selectedCard = {
    cardPosition,
    fruitIndex,
    element: cardImage,
  };

  if (gameState.firstCard === null) {
    gameState.firstCard = selectedCard;
    return;
  }

  const move = {
    first: gameState.firstCard,
    second: selectedCard,
    pair: gameState.firstCard.fruitIndex === selectedCard.fruitIndex,
  };

  gameState.moves.push(move);
  roundElement.textContent = `Round: ${gameState.moves.length}`;

  if (move.pair) {
    move.first.element.style.pointerEvents = "none";
    move.second.element.style.pointerEvents = "none";
    gameState.firstCard = null;
    return;
  }

  gameState.boardLocked = true;
  gameState.mismatchTimeout = setTimeout(() => {
    move.first.element.src = cardBack;
    move.second.element.src = cardBack;
    gameState.firstCard = null;
    gameState.boardLocked = false;
    gameState.mismatchTimeout = null;
  }, 1000);
}

// Startet eine neue Runde und zeigt das zufällig gemischte Spielfeld an.
function renderBoard() {
  playerElement.textContent = `Player: ${nameElement.value}`;
  playerElement.style.display = "block";
  labelElement.style.display = "none";
  nameElement.style.display = "none";
  startButton.style.display = "none";

  boardElement.innerHTML = "";
  boardElement.style.display = "grid";
  resetButton.style.display = "block";
  roundElement.style.display = "block";
  roundElement.textContent = "Round: 0";

  gameState.cardIndices = createBoardValues();
  gameState.moves = [];
  gameState.firstCard = null;
  gameState.boardLocked = false;
  clearTimeout(gameState.mismatchTimeout);
  gameState.mismatchTimeout = null;

  for (
    let position = 0;
    position < gameState.cardIndices.length;
    position += 1
  ) {
    boardElement.appendChild(createCard(position));
  }
}

// Beendet das aktuelle Spiel und zeigt die Startansicht wieder an.
function reset() {
  clearTimeout(gameState.mismatchTimeout);
  gameState.mismatchTimeout = null;
  gameState.cardIndices = [];
  gameState.moves = [];
  gameState.firstCard = null;
  gameState.boardLocked = false;

  boardElement.innerHTML = "";
  boardElement.style.display = "none";
  resetButton.style.display = "none";
  labelElement.style.display = "block";
  nameElement.style.display = "block";
  startButton.style.display = "block";
  playerElement.style.display = "none";
  nameElement.value = "";
  roundElement.textContent = "";
  roundElement.style.display = "none";
}
