/**
 * buildController.js  —  Procedural PS5 controller geometry
 *
 * This is the FALLBACK model shown when no GLB is loaded.
 * Once you load your own GLB (see useController.js), this gets hidden.
 */

import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export function buildController(scene) {
  const controller = new THREE.Group();
  scene.add(controller);

  const mats = {}; // named materials — applyTheme.js updates these

  const rb = (w, h, d, r, s = 3) => new RoundedBoxGeometry(w, h, d, s, r);

  function mkMat(key, color, roughness, metalness = 0.05) {
    const m = new THREE.MeshStandardMaterial({ color, roughness, metalness });
    if (key) mats[key] = m;
    return m;
  }

  function addPart(geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx, ry, rz);
    mesh.castShadow = true;
    controller.add(mesh);
    return mesh;
  }

  // Body
  addPart(rb(1.1, 0.42, 0.38, 0.10), mkMat("body", "#e8e8f0", 0.82),  0,     0.10,  0);
  addPart(rb(0.7, 0.32, 0.36, 0.08), mats.body,                        0,     0.00,  0);
  addPart(rb(0.26, 0.52, 0.28, 0.09), mkMat("grip", "#1a1a2e", 0.90), -0.35, -0.22, 0.02);
  addPart(rb(0.26, 0.52, 0.28, 0.09), mats.grip,                       0.35, -0.22, 0.02);
  // Bumpers
  addPart(rb(0.22, 0.09, 0.18, 0.04), mats.body, -0.46,  0.26, -0.06);
  addPart(rb(0.22, 0.09, 0.18, 0.04), mats.body,  0.46,  0.26, -0.06);
  // Triggers
  addPart(rb(0.12, 0.18, 0.10, 0.03), mats.body, -0.46, 0.32, -0.15, -0.3);
  addPart(rb(0.12, 0.18, 0.10, 0.03), mats.body,  0.46, 0.32, -0.15, -0.3);
  // Touchpad
  addPart(rb(0.32, 0.20, 0.025, 0.04), mkMat(null, "#22223a", 0.08, 0.2), 0, 0.09, 0.32);
  // Analog sticks
  addPart(new THREE.CylinderGeometry(0.10, 0.12, 0.04, 20), mats.grip, -0.28,  0.03, 0.18);
  addPart(new THREE.CylinderGeometry(0.10, 0.12, 0.04, 20), mats.grip,  0.22, -0.10, 0.18);
  const shaftMat = mkMat(null, "#222233", 0.5);
  addPart(new THREE.CylinderGeometry(0.045, 0.045, 0.12, 12), shaftMat, -0.28,  0.10, 0.18);
  addPart(new THREE.CylinderGeometry(0.045, 0.045, 0.12, 12), shaftMat,  0.22, -0.04, 0.18);
  const capMat = mkMat("cap", "#111122", 0.5);
  addPart(new THREE.SphereGeometry(0.065, 20, 20), capMat, -0.28, 0.16, 0.18);
  addPart(new THREE.SphereGeometry(0.065, 20, 20), capMat,  0.22, 0.02, 0.18);
  // D-Pad
  const dpMat = mkMat("dpad", "#1a1a2e", 0.4);
  addPart(rb(0.28, 0.09, 0.03, 0.01), dpMat, -0.48, 0.08, 0.17);
  addPart(rb(0.09, 0.28, 0.03, 0.01), dpMat, -0.48, 0.08, 0.17);
  // Face buttons
  const btnDefs = [
    { key: "tri", pos: [0.47,  0.21, 0.16] },
    { key: "cir", pos: [0.55,  0.12, 0.16] },
    { key: "cro", pos: [0.39,  0.12, 0.16] },
    { key: "sqr", pos: [0.47,  0.03, 0.16] },
  ];
  const btnMeshes = {};
  btnDefs.forEach(({ key, pos }) => {
    const m = mkMat(key, "#ffffff", 0.25, 0.1);
    m.emissive = new THREE.Color("#000000");
    m.emissiveIntensity = 0;
    btnMeshes[key] = addPart(new THREE.SphereGeometry(0.055, 20, 20), m, ...pos);
  });
  // PS button
  addPart(new THREE.SphereGeometry(0.035, 16, 16), mkMat("ps", "#ddddee", 0.2, 0.3), 0, 0.01, 0.36);
  // Options/Create
  const optMat = new THREE.MeshStandardMaterial({ color: "#333344", roughness: 0.5 });
  [-0.1, 0.1].forEach((x) => {
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.02, 16), optMat);
    c.position.set(x, 0.14, 0.33); c.rotation.x = Math.PI / 2;
    controller.add(c);
  });
  // LED bar
  const ledBarMat = mkMat("ledbar", "#0088ff", 0.1, 0.3);
  ledBarMat.emissive = new THREE.Color("#0088ff");
  ledBarMat.emissiveIntensity = 0;
  addPart(rb(0.26, 0.018, 0.01, 0.005), ledBarMat, 0, -0.01, 0.35);

  return { controller, mats, btnDefs, btnMeshes };
}
