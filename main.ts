import * as fs from "node:fs";

// Final review: star rating, the 6:30 shriek, and the worn snooze button
// as the punchline — specific to this clock, one bleary breath.
const line =
  "★★★★★ At 6:30 it shrieks like I owe it money, but its worn-smooth snooze button remains the most forgiving relationship in my life.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line, "utf8");
console.log(line.length, line);
