/**
 * presets.js  —  Color themes
 * ─────────────────────────────────────────────────────────────────────────────
 * Add your own theme by copying any block and changing the values.
 * It will appear in the panel automatically.
 *
 * Keys:
 *   body    — main shell color
 *   grip    — handle grip color
 *   tri     — △ Triangle button
 *   cir     — ○ Circle button
 *   cro     — ✕ Cross button
 *   sqr     — □ Square button
 *   led     — LED light bar color
 *   ledInt  — LED brightness (0.1 → 4.0)
 *   ledOn   — LED on at start (true / false)
 *   skin    — 'matte' or 'glossy'
 */

export const PRESETS = {
  "Classic PS5": {
    body: "#e8e8f0", grip: "#1a1a2e",
    tri: "#00c896", cir: "#ff4466", cro: "#5599ff", sqr: "#dd88ff",
    led: "#0088ff", ledInt: 1.2, ledOn: false, skin: "matte",
  },
  "Dark Mode": {
    body: "#1c1c2e", grip: "#0a0a14",
    tri: "#00ff99", cir: "#ff2255", cro: "#2266ff", sqr: "#cc44ff",
    led: "#00ffcc", ledInt: 2.0, ledOn: true, skin: "glossy",
  },
  "Neon": {
    body: "#0d0d1a", grip: "#05050f",
    tri: "#39ff14", cir: "#ff073a", cro: "#00d4ff", sqr: "#ff00ff",
    led: "#ff00ff", ledInt: 3.0, ledOn: true, skin: "glossy",
  },
  "Sakura": {
    body: "#ffe0ef", grip: "#c2748c",
    tri: "#ff88aa", cir: "#ff6688", cro: "#ffaacc", sqr: "#ffccdd",
    led: "#ff66aa", ledInt: 1.0, ledOn: false, skin: "matte",
  },
  "Midnight Gold": {
    body: "#1a1400", grip: "#0d0a00",
    tri: "#ffd700", cir: "#ffaa00", cro: "#ffe066", sqr: "#ffcc44",
    led: "#ffd700", ledInt: 1.8, ledOn: true, skin: "glossy",
  },

  // ─── ADD YOUR OWN THEME BELOW ────────────────────────────────────────────
  // "My Theme": {
  //   body: "#ff0000", grip: "#220000",
  //   tri: "#ffff00",  cir: "#ff8800", cro: "#ff4400", sqr: "#ff0044",
  //   led: "#ff0000",  ledInt: 2.5, ledOn: true, skin: "glossy",
  // },
};

export const DEFAULT_PRESET = "Classic PS5";
