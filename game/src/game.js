// Game state and rules for The Vowel Thief: 10 words, 3 lives, 30 seconds a word.
// A word is solved when every stolen vowel is put back in the right place.
// The thief dares the player on every check: take the dare and a right answer
// pays double, but a wrong one costs 2 lives instead of 1.
import { pickGameWords, vowelSlots } from "./words.js";

export const ROUNDS = 10;
export const LIVES = 3;
export const SECONDS_PER_WORD = 30;
export const BASE_POINTS = 100;
export const TIME_BONUS_PER_SECOND = 10;

export function newGame() {
  return {
    screen: "title",
    words: pickGameWords(),
    round: 0,
    score: 0,
    lives: LIVES,
    solved: 0,
    timeLeft: SECONDS_PER_WORD,
    filled: [], // one entry per vowel slot: null or the letter typed
    locked: false,
    dare: false, // true while the current check rides on the thief's dare
  };
}

/** Where the player is on the trail: rounds climb from warm-up to the lair. */
export function zoneFor(round) {
  if (round < 3) return "WARM-UP";
  if (round < 7) return "ON THE TRAIL";
  return "THE THIEF'S LAIR";
}

export function currentWord(state) {
  return state.words[state.round];
}

export function slotsOf(state) {
  return vowelSlots(currentWord(state).word);
}

/** Start a round: fresh empty vowel slots, a full timer, no dare riding. */
export function startRound(state) {
  state.timeLeft = SECONDS_PER_WORD;
  state.filled = slotsOf(state).map(() => null);
  state.locked = false;
  state.dare = false;
}

/** Fill the next empty vowel slot. Returns false when no slot is empty. */
export function fillNext(state, letter) {
  const at = state.filled.indexOf(null);
  if (at === -1) return false;
  state.filled[at] = letter;
  return true;
}

/** Clear one filled slot (mouse click on a filled tile). */
export function clearSlot(state, slotIndex) {
  if (state.filled[slotIndex] !== null) state.filled[slotIndex] = null;
}

export function clearAll(state) {
  state.filled = state.filled.map(() => null);
}

export function allFilled(state) {
  return state.filled.every((v) => v !== null);
}

/** Which filled slots are wrong, by slot index. Empty when the word is right. */
export function wrongSlots(state) {
  const word = currentWord(state).word;
  const slots = slotsOf(state);
  const wrong = [];
  slots.forEach((pos, i) => {
    if (state.filled[i] !== word[pos]) wrong.push(i);
  });
  return wrong;
}

/** Score a solved word: base points plus a bonus for seconds left.
 * A dare doubles the whole haul. */
export function awardPoints(state) {
  const gained = (BASE_POINTS + state.timeLeft * TIME_BONUS_PER_SECOND) * (state.dare ? 2 : 1);
  state.score += gained;
  state.solved += 1;
  return gained;
}

export function loseLife(state) {
  state.lives -= 1;
  return state.lives;
}

/** Lose several lives at once — a failed dare costs 2. */
export function loseLives(state, count) {
  state.lives -= count;
  return state.lives;
}

export function gameOver(state) {
  return state.lives <= 0 || state.round >= ROUNDS;
}

export function won(state) {
  return state.solved >= ROUNDS;
}

/** Rank title for the end screen, by final score. */
export function rankFor(score) {
  if (score >= 2500) return "Master Wordsmith";
  if (score >= 1800) return "Vowel Hero";
  if (score >= 1000) return "Thief-Catcher";
  return "Apprentice Sleuth";
}
