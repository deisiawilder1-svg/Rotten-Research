// starting point, make question box, answer box, notes box, and hints box connected together

// using document.getElementById to get the input elements
const questionInput = document.getElementById("questionInput");
const answerInput = document.getElementById("answerInput");
const notesInput = document.getElementById("notesInput");
const hintsInput = document.getElementById("hintsInput");

// nextButton and backButton to navigate through the cards
const nextButton = document.getElementById("nextButton");
const backButton = document.getElementById("backButton");

// card count to display the current card index and total number of cards
const cardCount = document.getElementById("cardCount");

const setNameInput = document.getElementById("setNameInput");
const deleteCardButton = document.getElementById("deleteCardButton");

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

function updateCardCount() {
  // currentCardIndex + 1 tells us which card we're currently viewing
  // cards.length tells us how many cards exist
  // The backticks allow us to insert JavaScript variables directly into a string. This is called a template literal
  cardCount.textContent = `${currentCardIndex + 1}/${cards.length}`;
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
  updateCardCount();

  //   window.scrollTo(0, 0); scrolls the window to the top of the page
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

function previousCard() {
  saveCurrentCard();

  // if (currentCardIndex > 0) checks whether there's a previous card
  if (currentCardIndex > 0) {
    // currentCardIndex-- moves backward one card
    currentCardIndex--;
    // loadCurrentCard() displays the previous card's information
    loadCurrentCard();
    updateCardCount();
  }
}

function deleteCard() {
  // Don't delete the only remaining card
  if (cards.length === 1) {
    cards[0] = {
      question: "",
      answer: "",
      notes: "",
      hints: "",
    };
  } else {
    // splice() removes the current card from the cards array
    // currentCardIndex is the index of the card to remove
    // 1 is the number of cards to remove (in this case, just one)
    cards.splice(currentCardIndex, 1);

    if (currentCardIndex >= cards.length) {
      currentCardIndex = cards.length - 1;
    }
  }

  loadCurrentCard();
  updateCardCount();
  saveProgress();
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

function saveProgress() {
  saveCurrentCard();

  // This tells the browser to save information under the name "rottenResearchData"
  localStorage.setItem(
    "rottenResearchData",
    // This converts our JavaScript object into text because localStorage cannot directly store JavaScript objects
    JSON.stringify({
      // saving the cards (question, answer, notes, hints) and the current card index (number of cards) into localStorage
      cards: cards,
      currentCardIndex: currentCardIndex,
      setName: setNameInput.value,
    }),
  );
}

function loadProgress() {
  // This retrieves the saved data from localStorage under the name "rottenResearchData"
  const savedData = localStorage.getItem("rottenResearchData");

  // if (savedData) checks whether anything was actually saved
  if (savedData) {
    // JSON.parse converts the text back into a JavaScript
    const parsedData = JSON.parse(savedData);
    setNameInput.value = parsedData.setName || "";

    cards = parsedData.cards;
    currentCardIndex = parsedData.currentCardIndex;
  }

  loadCurrentCard();
  updateCardCount();
}

loadProgress();

nextButton.addEventListener("click", nextCard);
backButton.addEventListener("click", previousCard);

// using the "input" event to save progress whenever the user types in any of the input fields
questionInput.addEventListener("input", saveProgress);
answerInput.addEventListener("input", saveProgress);
notesInput.addEventListener("input", saveProgress);
hintsInput.addEventListener("input", saveProgress);

setNameInput.addEventListener("input", saveProgress);
deleteCardButton.addEventListener("click", deleteCard);
