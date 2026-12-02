// DOM rendering for The Vowel Thief: screens, tiles, HUD, town lights, feedback.
import { currentWord, slotsOf, wrongSlots, zoneFor } from "./game.js";

const $ = (id) => document.getElementById(id);
const HOUSES = 10;

/**
 * The town, on every screen that has one: one house per word to save.
 * Each saved word lights a house, so the town visibly comes back to life
 * as the player wins — dark on the title screen, fully lit at the end.
 */
export function renderTown(state) {
  for (const strip of document.querySelectorAll(".town")) {
    strip.innerHTML = "";
    for (let i = 0; i < HOUSES; i++) {
      const house = document.createElement("div");
      house.className = "house" + (i < state.solved ? " lit" : "");
      house.appendChild(document.createElement("i"));
      strip.appendChild(house);
    }
  }
  for (const count of document.querySelectorAll(".town-count")) {
    count.textContent = `${state.solved}/${HOUSES}`;
  }
}

/** The trail zone for the current round, shown above the clue. */
export function renderZone(state) {
  $("zone").textContent = `ZONE: ${zoneFor(state.round)}`;
}

export function showScreen(name) {
  for (const s of ["title", "play", "end"]) $(`screen-${s}`).classList.toggle("hidden", s !== name);
  $("hud").classList.toggle("hidden", name !== "play");
  $("timer-bar").style.visibility = name === "play" ? "visible" : "hidden";
}

export function renderHud(state) {
  $("hud-round").textContent = `${Math.min(state.round + 1, 10)}/10`;
  $("hud-score").textContent = state.score;
  $("hud-lives").textContent = "♥".repeat(Math.max(state.lives, 0)) + "♡".repeat(Math.max(3 - state.lives, 0));
  const time = $("hud-time");
  time.textContent = state.timeLeft;
  time.classList.toggle("low", state.timeLeft <= 5);
  $("timer-fill").style.width = `${(state.timeLeft / 30) * 100}%`;
}

/** Draw the word tiles: consonants shown, vowel slots blank (or filled). */
export function renderTiles(state, mark) {
  const word = currentWord(state).word;
  const slots = slotsOf(state);
  const slotIndex = new Map(slots.map((pos, i) => [pos, i]));
  const wrong = mark === "wrong" ? new Set(wrongSlots(state)) : new Set();
  const box = $("tiles");
  box.innerHTML = "";
  for (let i = 0; i < word.length; i++) {
    const tile = document.createElement("div");
    tile.className = "tile";
    if (slotIndex.has(i)) {
      const si = slotIndex.get(i);
      tile.classList.add("vowel-slot");
      tile.dataset.slot = String(si);
      const letter = state.filled[si];
      if (letter !== null) {
        tile.textContent = letter;
        tile.classList.add("filled");
        if (mark === "right") tile.classList.add("right");
        else if (mark === "wrong" && wrong.has(si)) tile.classList.add("wrong");
        else if (mark === "wrong") tile.classList.add("right");
      } else {
        tile.textContent = "?";
        if (state.filled.indexOf(null) === si) tile.classList.add("next");
      }
    } else {
      tile.textContent = word[i];
    }
    box.appendChild(tile);
  }
}

export function renderClue(state) {
  $("clue").textContent = `“${currentWord(state).clue}”`;
}

export function setFeedback(text, kind) {
  const el = $("feedback");
  el.textContent = text || "\u00a0";
  el.className = kind === "good" ? "good" : kind === "bad" ? "bad" : "";
}

export function renderEnd(state, wonGame) {
  $("end-title").textContent = wonGame ? "CASE CLOSED!" : "THE THIEF ESCAPED…";
  $("end-line").textContent = wonGame
    ? "You put every stolen vowel back where it belongs."
    : `The thief kept ${10 - state.solved} word${10 - state.solved === 1 ? "" : "s"} — but you saved ${state.solved}.`;
  $("end-score").textContent = state.score;
  $("end-words").textContent = `${state.solved}/10`;
  $("end-rank").textContent = wonGame || state.score >= 1000 ? rankText(state.score) : "Apprentice Sleuth";
  renderTown(state);
}

import { rankFor } from "./game.js";
function rankText(score) {
  return rankFor(score);
}
