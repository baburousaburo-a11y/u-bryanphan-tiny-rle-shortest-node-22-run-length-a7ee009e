// Readable source for the Tiny RLE encoder (main.ts).
//
// The entrypoint main.ts is the golfed form of this program: same
// algorithm, same input/output contract, compressed to the fewest bytes
// for the "shortest solution wins" scoring. This file is the readable
// source it was made from, kept in the repository for review.
//
// Contract (from the kit): read the single case file in /input, write
// the answer to /output/<id>.out. The input's first line is T, the
// number of lines that follow; each of those lines is 1..10000
// uppercase ASCII letters. Each output line is the run-length encoding
// of the matching input line: every maximal run of one letter becomes
// its length in decimal followed by the letter (AAABBC -> 3A2B1C).
// A run never continues across lines, because a line break is not a
// letter, so encoding the whole body at once with one regex is safe:
// /([A-Z])\1*/g matches each maximal run of a single capital letter,
// and the replacement writes the run's length plus its letter.
//
// The input/output directories default to /input and /output; the
// MAKEFUN_INPUT_DIR and MAKEFUN_OUTPUT_DIR environment variables
// override them, which is handy for local testing.

const fs = require("fs");

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// The harness mounts exactly one case file in the input directory.
const name = fs.readdirSync(inputDir)[0];
const text = String(fs.readFileSync(inputDir + "/" + name));

// Drop the first line (T) and encode each line on its own: a run
// never continues across lines, so encode line by line rather than
// relying on the regex never matching a line break. The split keeps
// the trailing empty piece, so the join restores the final newline
// and the output bytes are unchanged.
const body = text.slice(text.indexOf("\n") + 1);
const encoded = body
  .split("\n")
  .map((line) => line.replace(/([A-Z])\1*/g, (run) => run.length + run[0]))
  .join("\n");

// The output file mirrors the input file's stem: <id>.in -> <id>.out.
fs.writeFileSync(outputDir + "/" + name.slice(0, -2) + "out", encoded);
