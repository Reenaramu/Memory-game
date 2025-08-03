const emojiEntities = [
  '&#128054;', // 🐶
  '&#128049;', // 🐱
  '&#128021;', // 🦊
  '&#128059;', // 🐻
  '&#128056;', // 🐸
  '&#128060;', // 🐼
  '&#128018;', // 🐒
  '&#129409;'  // 🦁
];

let cardValues = [...emojiEntities, ...emojiEntities]; // Duplicate for pairs
let flippedCards = [];
let matchedCards = [];

const gameBoard = document.getElementById('gameBoard');
const restartBtn = document.getElementById('restartBtn');

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function createCard(value, index) {
  const card = document.createElement('div');
  card.classList.add('card');
  card.dataset.index = index;

  const cardInner = document.createElement('div');
  cardInner.classList.add('card-inner');

  const front = document.createElement('div');
  front.classList.add('card-front');
  front.innerHTML = '?';

  const back = document.createElement('div');
  back.classList.add('card-back');
  back.innerHTML = value;

  cardInner.appendChild(front);
  cardInner.appendChild(back);
  card.appendChild(cardInner);

  card.addEventListener('click', () => handleCardClick(card, value));

  return card;
}

function handleCardClick(card, value) {
  if (
    card.classList.contains('flipped') ||
    flippedCards.length === 2 ||
    matchedCards.includes(card)
  ) return;

  card.classList.add('flipped');
  flippedCards.push({ card, value });

  if (flippedCards.length === 2) {
    const [first, second] = flippedCards;
    if (first.value === second.value) {
      matchedCards.push(first.card, second.card);
      flippedCards = [];
    } else {
      setTimeout(() => {
        first.card.classList.remove('flipped');
        second.card.classList.remove('flipped');
        flippedCards = [];
      }, 800);
    }
  }

  if (matchedCards.length === cardValues.length) {
    setTimeout(() => alert('🎉 You matched all pairs!'), 500);
  }
}

function setupGame() {
  gameBoard.innerHTML = '';
  matchedCards = [];
  flippedCards = [];
  const shuffled = [...cardValues];
  shuffle(shuffled);

  shuffled.forEach((value, index) => {
    const card = createCard(value, index);
    gameBoard.appendChild(card);
  });
}

restartBtn.addEventListener('click', setupGame);
window.addEventListener('load', setupGame);
