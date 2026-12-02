// Keyboard + mouse input for The Vowel Thief.
// Vowels fill slots left to right; Enter checks; D takes the thief's dare
// (double points or double the price); Backspace undoes; clicking a filled
// tile clears it; the on-screen vowel buttons work by mouse too.
import { VOWELS } from "./words.js";

export function bindInput(hooks) {
  document.addEventListener("keydown", (event) => {
    if (hooks.screen() !== "play") return;
    const key = event.key.toUpperCase();
    if (VOWELS.has(key) && key.length === 1) {
      hooks.onVowel(key);
      event.preventDefault();
    } else if (event.key === "Enter") {
      hooks.onCheck();
    } else if (key === "D") {
      hooks.onDare();
    } else if (event.key === "Backspace") {
      hooks.onUndo();
      event.preventDefault();
    }
  });

  for (const btn of document.querySelectorAll(".vowel-btn")) {
    btn.addEventListener("click", () => {
      if (hooks.screen() === "play") hooks.onVowel(btn.dataset.vowel);
    });
  }

  document.getElementById("tiles").addEventListener("click", (event) => {
    const tile = event.target.closest(".vowel-slot");
    if (tile && hooks.screen() === "play") hooks.onTileClick(Number(tile.dataset.slot));
  });

  document.getElementById("btn-check").addEventListener("click", () => {
    if (hooks.screen() === "play") hooks.onCheck();
  });
  document.getElementById("btn-dare").addEventListener("click", () => {
    if (hooks.screen() === "play") hooks.onDare();
  });
  document.getElementById("btn-clear").addEventListener("click", () => {
    if (hooks.screen() === "play") hooks.onClear();
  });
}
