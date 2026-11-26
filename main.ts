import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "He stuffs bills through my gate, smells of forty other dogs, and sprints off when I bark — five stars, he knows who owns the fence.";

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", entry + "\n", "utf8");
