// starting point, make question box, answer box, notes box, and hints box connected together

// using document.getElementById to get the input elements
const questionInput = document.getElementById("questionInput");
const answerInput = document.getElementById("answerInput");
const notesInput = document.getElementById("notesInput");
const hintsInput = document.getElementById("hintsInput");

const nextButton = document.getElementById("nextButton");
const backButton = document.getElementById("backButton");

// cards array to store the cards
// currentCardIndex to keep track of the current card
function saveCurrentCard() {
  cards[currentCardIndex].question = questionInput.value;
  cards[currentCardIndex].answer = answerInput.value;
  cards[currentCardIndex].notes = notesInput.value;
  cards[currentCardIndex].hints = hintsInput.value;
}

// make sure the current card is saved before moving to the next card
function loadCurrentCard() {
  questionInput.value = cards[currentCardIndex].question;
  answerInput.value = cards[currentCardIndex].answer;
  notesInput.value = cards[currentCardIndex].notes;
  hintsInput.value = cards[currentCardIndex].hints;
}

function nextCard() {
  // saveCurrentCard() saves everything the user typed into the current card
  saveCurrentCard();

  // currentCardIndex++ moves us to the next card
  currentCardIndex++;

  // checking to see if the card exists
  // If it doesn't exist, cards.push() creates a brand-new empty card
  if (currentCardIndex >= cards.length) {
    cards.push({
      question: "",
      answer: "",
      notes: "",
      hints: "",
    });
  }

  // loadCurrentCard() displays the current card's content in the input fields
  loadCurrentCard();
}

function previousCard() {
  saveCurrentCard();

  // if (currentCardIndex > 0) checks whether there's a previous card
  if (currentCardIndex > 0) {
    // currentCardIndex-- moves backward one card
    currentCardIndex--;
    // loadCurrentCard() displays the previous card's information
    loadCurrentCard();
  }
}

let cards = [
  {
    question: "",
    answer: "",
    notes: "",
    hints: "",
  },
];

let currentCardIndex = 0;

nextButton.addEventListener("click", nextCard);
backButton.addEventListener("click", previousCard);
