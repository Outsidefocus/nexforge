/**
 * applyTheme.js  —  Applies colors to all 3D materials
 *
 * Called every time the user changes any color/skin/LED setting.
 * Works on both the procedural controller AND your own GLB model.
 */

import * as THREE from "three";

export function applyTheme(cfg, mats, btnDefs, ledLight, userModel) {
  const rough = cfg.skin === "glossy" ? 0.06 : 0.82;
  const metal = cfg.skin === "glossy" ? 0.22 : 0.02;

  // Procedural controller materials
  mats.body.color.set(cfg.body);
  mats.body.roughness = rough;
  mats.body.metalness = metal;
  mats.grip.color.set(cfg.grip);
  mats.grip.roughness = Math.min(rough + 0.15, 1.0);
  mats.dpad.color.set(cfg.grip);

  btnDefs.forEach(({ key }) => {
    mats[key].color.set(cfg[key]);
    mats[key].emissive.set(cfg.led);
    mats[key].emissiveIntensity = cfg.ledOn ? 0.35 : 0;
  });

  mats.ledbar.color.set(cfg.led);
  mats.ledbar.emissive.set(cfg.led);
  mats.ledbar.emissiveIntensity = cfg.ledOn ? cfg.ledInt * 1.2 : 0;

  if (mats.ps) {
    mats.ps.emissive = new THREE.Color(cfg.ledOn ? cfg.led : "#000000");
    mats.ps.emissiveIntensity = cfg.ledOn ? cfg.ledInt * 0.4 : 0;
  }
  if (mats.cap) mats.cap.roughness = cfg.skin === "glossy" ? 0.05 : 0.5;

  ledLight.color.set(cfg.led);
  ledLight.intensity = cfg.ledOn ? cfg.ledInt * 0.4 : 0;

  if (userModel) applyThemeToGLB(cfg, userModel);
}

/**
 * ─────────────────────────────────────────────────────────────────────────────
 * HOW TO MAP YOUR OWN GLB MODEL'S PARTS TO COLORS
 * ─────────────────────────────────────────────────────────────────────────────
 *
 * STEP 1 — Find your material names:
 *   Uncomment the console.log line below, load your GLB,
 *   then open DevTools (F12) → Console to see all material names printed.
 *
 * STEP 2 — Add a line for each part you want to color:
 *   if (name.includes("YOUR_MATERIAL_NAME")) {
 *     mat.color.set(cfg.body);   ← or cfg.grip, cfg.tri, cfg.led etc.
 *     return;
 *   }
 *
 * STEP 3 — For the LED bar specifically:
 *   if (name.includes("LED")) {
 *     mat.emissive.set(cfg.led);
 *     mat.emissiveIntensity = cfg.ledOn ? cfg.ledInt : 0;
 *     return;
 *   }
 *
 * EXAMPLE (typical DualSense GLB material names):
 *   "Controller_Body_Mat"  → cfg.body
 *   "Controller_Grip_Mat"  → cfg.grip
 *   "Button_Triangle"      → cfg.tri
 *   "Button_Circle"        → cfg.cir
 *   "Button_Cross"         → cfg.cro
 *   "Button_Square"        → cfg.sqr
 *   "LightBar"             → cfg.led  (use emissive)
 * ─────────────────────────────────────────────────────────────────────────────
 */
function applyThemeToGLB(cfg, model) {
  const rough = cfg.skin === "glossy" ? 0.08 : 0.80;
  const metal = cfg.skin === "glossy" ? 0.25 : 0.03;

  model.traverse((node) => {
    if (!node.isMesh || !node.material) return;
    const mat  = node.material;
    const name = mat.name || "";

    // ── STEP 1: Uncomment to see your material names in the console ───────────
    // console.log("GLB material:", name);

    // ── STEP 2: Add your mappings here ────────────────────────────────────────
    if (name.includes("Body"))     { mat.color.set(cfg.body); mat.roughness = rough; mat.metalness = metal; return; }
    // if (name.includes("Grip"))     { mat.color.set(cfg.grip); return; }
    // if (name.includes("Triangle")) { mat.color.set(cfg.tri);  return; }
    // if (name.includes("Circle"))   { mat.color.set(cfg.cir);  return; }
    // if (name.includes("Cross"))    { mat.color.set(cfg.cro);  return; }
    // if (name.includes("Square"))   { mat.color.set(cfg.sqr);  return; }
    // if (name.includes("LED") || name.includes("LightBar")) {
    //   mat.emissive.set(cfg.led);
    //   mat.emissiveIntensity = cfg.ledOn ? cfg.ledInt : 0;
    //   return;
    // }
    // ─────────────────────────────────────────────────────────────────────────

    // Default until you map your parts: tint everything with body color
    mat.color.set(cfg.body);
    mat.roughness = rough;
    mat.metalness = metal;
    mat.needsUpdate = true;
  });
}
