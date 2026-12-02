// Sell Ice to a Penguin in One Line — make.fun bounty entry
// Slug: u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624
// Gate: /output/entry.txt must be UTF-8 text of 1 to 199 characters.

// Revised: named the real Gentoo pebble-proposal ritual and gave the penguin
// a convincing reason to upgrade, instead of a generic "buy the upgrade".
const LINE = "Gentoo penguins propose with a plain pebble. Ours sparkles, keeps for years, and says what a pebble can't: 'I would cross the whole ocean for you.'";

import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
