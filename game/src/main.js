// Bootstrap for The Vowel Thief: screens, the round timer, and the check flow.
// ?shot=howto|play|solved|end opens a fixed state for screenshots (the same
// states the game reaches by playing); with no parameter the game starts on
// the title screen.
import {
  newGame, startRound, fillNext, clearSlot, clearAll, allFilled,
  wrongSlots, awardPoints, loseLife, loseLives, gameOver, won, rankFor,
  SECONDS_PER_WORD,
} from "./game.js";
import { showScreen, renderHud, renderTiles, renderClue, renderTown, renderZone, setFeedback, renderEnd } from "./render.js";
import { bindInput } from "./input.js";

let state = newGame();
let timer = null;

function stopTimer() {
  if (timer !== null) { clearInterval(timer); timer = null; }
}

function startTimer() {
  stopTimer();
  timer = setInterval(() => {
    if (state.screen !== "play" || state.locked) return;
    state.timeLeft -= 1;
    renderHud(state);
    if (state.timeLeft <= 0) {
      stopTimer();
      state.locked = true;
      const lives = loseLife(state);
      setFeedback(lives > 0 ? "Time up! The thief kept this word — 1 life lost." : "Time up! No lives left.", "bad");
      setTimeout(() => nextWord(), 1200);
    }
  }, 1000);
}

function beginRound() {
  startRound(state);
  state.screen = "play";
  showScreen("play");
  renderClue(state);
  renderZone(state);
  renderTown(state);
  renderTiles(state);
  setFeedback("");
  renderHud(state);
  startTimer();
}

function nextWord() {
  state.round += 1;
  if (gameOver(state)) return endGame();
  beginRound();
}

function endGame() {
  stopTimer();
  state.screen = "end";
  const win = won(state);
  renderEnd(state, win);
  showScreen("end");
}

function checkWord() {
  if (state.locked || !allFilled(state)) {
    if (!allFilled(state)) {
      state.dare = false; // an empty check never rides on the dare
      setFeedback("Fill every empty tile first!", "bad");
    }
    return;
  }
  state.locked = true;
  stopTimer();
  if (wrongSlots(state).length === 0) {
    const gained = awardPoints(state);
    renderTiles(state, "right");
    setFeedback(state.dare ? `Correct! +${gained} points — the dare paid off!` : `Correct! +${gained} points.`, "good");
    renderHud(state);
    renderTown(state); // the saved word lights one more house
    setTimeout(() => nextWord(), 1100);
  } else {
    const lost = state.dare ? 2 : 1;
    const lives = loseLives(state, lost);
    renderTiles(state, "wrong");
    setFeedback(
      lives > 0
        ? state.dare ? "The dare backfired! 2 lives lost — try again." : "Wrong vowels! 1 life lost — try again."
        : state.dare ? "The dare backfired! No lives left." : "Wrong vowels! No lives left.",
      "bad",
    );
    renderHud(state);
    setTimeout(() => {
      if (gameOver(state)) return endGame();
      clearAll(state);
      state.locked = false;
      state.dare = false;
      renderTiles(state);
      setFeedback("");
      startTimer();
    }, 1200);
  }
}

/** Take the thief's dare: this check pays double — or costs 2 lives. */
function dareWord() {
  if (state.locked) return;
  state.dare = true;
  checkWord();
}

function undoLast() {
  if (state.locked) return;
  for (let i = state.filled.length - 1; i >= 0; i--) {
    if (state.filled[i] !== null) { state.filled[i] = null; break; }
  }
  renderTiles(state);
}

bindInput({
  screen: () => state.screen,
  onVowel: (letter) => {
    if (state.locked) return;
    if (fillNext(state, letter)) renderTiles(state);
  },
  onCheck: checkWord,
  onDare: dareWord,
  onUndo: undoLast,
  onClear: () => { if (!state.locked) { clearAll(state); renderTiles(state); } },
  onTileClick: (slot) => {
    if (state.locked) return;
    clearSlot(state, slot);
    renderTiles(state);
  },
});

document.getElementById("btn-start").addEventListener("click", () => {
  state = newGame();
  state.screen = "play";
  beginRound();
});
document.getElementById("btn-again").addEventListener("click", () => {
  state = newGame();
  state.screen = "play";
  beginRound();
});

// Fixed screenshot states (same states normal play reaches).
const shot = new URLSearchParams(location.search).get("shot");
if (shot === "howto") {
  renderTown(state); // town all dark: nothing saved yet
  showScreen("title");
} else if (shot === "play" || shot === "solved") {
  state.screen = "play";
  state.words = [{ word: "COMPUTER", clue: "It runs your programs and games", tier: 2 }];
  state.round = 0;
  state.solved = shot === "solved" ? 3 : 2; // town already coming back to life
  beginRound();
  if (shot === "solved") {
    state.filled = ["O", "U", "E"];
    state.locked = true;
    renderTiles(state, "right");
    setFeedback("Correct! +400 points.", "good");
    state.score = 400;
    renderHud(state);
  } else {
    fillNext(state, "O");
    renderTiles(state);
  }
} else if (shot === "end") {
  state.screen = "end";
  state.score = 2340;
  state.solved = 10; // every house lit: the town is back
  renderEnd(state, true);
  showScreen("end");
} else {
  renderTown(state);
  showScreen("title");
}
