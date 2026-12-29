#!/usr/bin/env node
import { readFileSync } from "node:fs";

const REQUIRED_LABELS = [
  "Objective:",
  "Can do:",
  "Never:",
  "Validate:",
  "Complete when:",
  "Blocked exit:",
];
const MAX_CHARS = 4000;

const text = readFileSync(0, "utf8").trim();
const lower = text.toLowerCase();
const missing = REQUIRED_LABELS.filter((label) => !lower.includes(label.toLowerCase()));
const issues = [
  ...(missing.length ? [`Missing clauses: ${missing.join(", ")}`] : []),
  ...(text.length > MAX_CHARS ? [`Too long: ${text.length} chars (max ${MAX_CHARS})`] : []),
];

if (issues.length) {
  console.log(`CHECK FAILED:\n${issues.map((issue) => `- ${issue}`).join("\n")}`);
  process.exit(1);
}

console.log(`CHECK PASSED (${text.length} chars; all required clauses present).`);
