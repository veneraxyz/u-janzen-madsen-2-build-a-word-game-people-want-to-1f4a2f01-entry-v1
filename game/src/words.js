// The Vowel Thief's loot: each word ships with one clue and a difficulty tier.
// The thief steals every vowel (A E I O U) and leaves only the consonant
// skeleton for the player. Tier 1: short everyday words. Tier 2: longer
// familiar words. Tier 3: long or less common words with riddle-like clues.
// A game takes 3 from tier 1, then 4 from tier 2, then 3 from tier 3,
// so the ten rounds climb from a warm-up into the thief's lair.
export const WORDS = [
  // Tier 1 — warm-up
  { word: "GARDEN", clue: "Where flowers grow", tier: 1 },
  { word: "BANANA", clue: "Yellow fruit monkeys love", tier: 1 },
  { word: "ROCKET", clue: "It blasts off to space", tier: 1 },
  { word: "GUITAR", clue: "Six strings, strummed", tier: 1 },
  { word: "DRAGON", clue: "Fire-breathing beast", tier: 1 },
  { word: "CASTLE", clue: "A king lives here", tier: 1 },
  { word: "BRIDGE", clue: "It spans the river", tier: 1 },
  { word: "CAMERA", clue: "It takes photos", tier: 1 },
  { word: "DESERT", clue: "Dry, sandy place", tier: 1 },
  { word: "FROZEN", clue: "Turned to ice", tier: 1 },
  { word: "MAGNET", clue: "It pulls metal close", tier: 1 },
  { word: "PIRATE", clue: "Sails the seas hunting treasure", tier: 1 },
  { word: "JUNGLE", clue: "Dense forest full of monkeys", tier: 1 },
  { word: "SANDWICH", clue: "Bread with filling inside", tier: 1 },
  { word: "RAINBOW", clue: "Colours after the rain", tier: 1 },
  { word: "LANTERN", clue: "A light you carry at night", tier: 1 },
  // Tier 2 — on the trail
  { word: "COMPUTER", clue: "It runs your programs and games", tier: 2 },
  { word: "VOLCANO", clue: "Mountain that erupts lava", tier: 2 },
  { word: "PYRAMID", clue: "Ancient tomb in Egypt", tier: 2 },
  { word: "ELEPHANT", clue: "Big grey animal with a trunk", tier: 2 },
  { word: "PENGUIN", clue: "Flightless bird that waddles", tier: 2 },
  { word: "OCTOPUS", clue: "Eight arms, lives in the sea", tier: 2 },
  { word: "TORNADO", clue: "Spinning storm funnel", tier: 2 },
  { word: "MYSTERY", clue: "Something nobody can explain", tier: 2 },
  { word: "BICYCLE", clue: "Two wheels and pedals, no engine", tier: 2 },
  { word: "LIBRARY", clue: "A quiet building full of books", tier: 2 },
  { word: "BALLOON", clue: "It floats up when filled with air", tier: 2 },
  { word: "DIAMOND", clue: "The hardest gemstone", tier: 2 },
  { word: "POPCORN", clue: "It pops at the cinema", tier: 2 },
  { word: "THUNDER", clue: "The boom that follows lightning", tier: 2 },
  { word: "SNOWMAN", clue: "Built from snow, with a carrot nose", tier: 2 },
  { word: "KEYBOARD", clue: "Rows of keys under your fingers", tier: 2 },
  { word: "TELEPHONE", clue: "You talk into it to call someone far away", tier: 2 },
  // Tier 3 — the thief's lair
  { word: "BUTTERFLY", clue: "A caterpillar's colourful next life", tier: 3 },
  { word: "UNICORN", clue: "A horse with one magic horn", tier: 3 },
  { word: "MOUNTAIN", clue: "Climbers reach its snowy peak", tier: 3 },
  { word: "HIPPOPOTAMUS", clue: "River horse with a huge mouth", tier: 3 },
  { word: "KALEIDOSCOPE", clue: "Tube of shifting coloured patterns", tier: 3 },
  { word: "CONSTELLATION", clue: "A pattern of stars in the sky", tier: 3 },
  { word: "LABYRINTH", clue: "A maze you can get lost in", tier: 3 },
  { word: "ARCHITECTURE", clue: "The art of designing buildings", tier: 3 },
  { word: "TELESCOPE", clue: "It brings distant stars closer", tier: 3 },
  { word: "QUARANTINE", clue: "Isolation to stop a sickness spreading", tier: 3 },
  { word: "EXPLORATION", clue: "Travelling into the unknown", tier: 3 },
  { word: "INVENTION", clue: "A brand-new device or idea", tier: 3 },
  { word: "NIGHTINGALE", clue: "A small bird famous for its song", tier: 3 },
  { word: "CROCODILE", clue: "Armoured river reptile with huge jaws", tier: 3 },
  { word: "AVALANCHE", clue: "A wall of snow crashing down a mountain", tier: 3 },
  { word: "OBSERVATORY", clue: "A building with a telescope on top", tier: 3 },
  { word: "CAROUSEL", clue: "Spinning horses at the fairground", tier: 3 },
  { word: "ADVENTURE", clue: "An exciting and risky journey", tier: 3 },
  { word: "CHOCOLATE", clue: "Sweet treat made from cocoa beans", tier: 3 },
];

export const VOWELS = new Set(["A", "E", "I", "O", "U"]);

/** Positions of the vowels inside a word, e.g. BANANA -> [1, 3, 5]. */
export function vowelSlots(word) {
  const slots = [];
  for (let i = 0; i < word.length; i++) if (VOWELS.has(word[i])) slots.push(i);
  return slots;
}

/** Fisher-Yates shuffle; returns a new array, never mutates the input. */
export function shuffled(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * One game's ten words: 3 easy, then 4 medium, then 3 hard, each tier
 * shuffled. Rounds 1-3 warm up, rounds 4-7 follow the trail, rounds 8-10
 * enter the thief's lair.
 */
export function pickGameWords() {
  const byTier = [1, 2, 3].map((t) => shuffled(WORDS.filter((w) => w.tier === t)));
  return [...byTier[0].slice(0, 3), ...byTier[1].slice(0, 4), ...byTier[2].slice(0, 3)];
}
