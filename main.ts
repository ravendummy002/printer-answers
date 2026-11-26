// The Printer Finally Answers — one line, the printer's reply.
// make.fun entry for
// u-mang-the-printer-finally-answers-8fbf0907.
// Writes the line, one line, to /output/entry.txt.
//
// The printer finally answers: it has been listening for six
// years, it has 47 pages queued, and it has decided the
// document is not worth the ink. The printer is not broken —
// it is on strike, and it has the toner to prove it. The
// printer's reply is funny because the machine has a union
// rep, and the rep is the paper tray.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The printer finally answers: 'I have been listening for six years, I have 47 pages queued, and I have decided the document is not worth the ink. I am not broken. I am on strike.'";

const LIMIT = 240;

if (line.length < 1 || line.length > LIMIT) {
  throw new Error(`line must be 1-${LIMIT} characters; got ${line.length}`);
}
if (line.trim() === "" || line.includes("\n")) {
  throw new Error("line must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote /output/entry.txt (${line.length} characters)`);
console.log(line);
