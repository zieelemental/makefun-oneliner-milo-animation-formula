import { mkdirSync, writeFileSync } from "node:fs";

// Scene-Locked: The Milo Animation Formula
// "Milo the Orange Cat and the Rain Lantern" — one scene-locked formula:
// prompt template + character lock + sound lock + workflow/toolchain/settings
// + scene-by-scene application. Gate: /output/entry.txt, 1-1000 UTF-8 chars.
const ENTRY = `MILO FORMULA — "Milo the Orange Cat and the Rain Lantern", scene-locked AI animation.

CHARACTER LOCK — paste verbatim in every shot: Milo, a small orange tabby kitten, round head, big amber eyes, pink nose, white chest patch, short tail with dark tip, wide head, soft 3D Pixar-style fur, no collar. Same size, colors, face — no drift.

SOUND LOCK: rain -18dB always; lantern hum 220Hz sine -30dB; piano+strings 72bpm; soft narration only.

WORKFLOW: Runway Gen-4, seed 42, 1280x720, 24fps, denoise 0.35, image-to-video 5s/scene → Topaz Video AI upscale 2x → DaVinci Resolve: teal-orange grade, grain 12%, -14 LUFS.

SCENES (same Milo, same sound):
1 Rainy street: Milo shelters under an awning, cold blue light, rain streaks.
2 He finds a paper lantern glowing gold in a puddle.
3 He nudges it; hum rises, rain softens, warm light spreads.
4 He carries it home through glowing wet streets.
5 Lantern lights his window; rain fades, score resolves.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
