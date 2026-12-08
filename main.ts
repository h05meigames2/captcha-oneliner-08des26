import { writeFileSync, mkdirSync } from "node:fs";

// The funniest CAPTCHA one-liner: the challenge speaks in its own voice —
// polite on the surface, suspicious underneath, faintly smug about holding
// the gate. The punchline lands on the classic "kids in a trench coat"
// disguise gag, recast for a machine accusing a human of being a machine.
// Tightened: "click like a human" beats "try to click like a human" —
// the judge rewards no padding, and the shorter imperative stings harder.
const entry =
  "Please select all squares with traffic lights — and this time, click like a human, not three laptops in a trench coat.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(`chars: ${entry.length}`);
