/**
 * buildScene.js  —  Three.js scene, camera, lights, orbit controls
 * Called once when the canvas element mounts.
 */

import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

export function buildScene(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#0c0c1a");
  scene.fog = new THREE.FogExp2("#0c0c1a", 0.1);

  const camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.01, 100);
  camera.position.set(0, 0.3, 2.6);

  const controls = new OrbitControls(camera, canvas);
  controls.enablePan = false;
  controls.minDistance = 0.8;
  controls.maxDistance = 5;
  controls.minPolarAngle = Math.PI / 6;
  controls.maxPolarAngle = Math.PI * 0.78;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.6;
  controls.enableDamping = true;

  // Lights
  scene.add(new THREE.AmbientLight("#ffffff", 0.55));
  const sun = new THREE.DirectionalLight("#ffffff", 1.1);
  sun.position.set(3, 5, 3); sun.castShadow = true; scene.add(sun);
  const fill = new THREE.DirectionalLight("#aaccff", 0.4);
  fill.position.set(-3, 2, -2); scene.add(fill);
  const top = new THREE.PointLight("#ffffff", 0.4, 8);
  top.position.set(0, 3, 0); scene.add(top);

  // LED light — intensity toggled by LED controls
  const ledLight = new THREE.PointLight("#0088ff", 0, 2);
  ledLight.position.set(0, 0, 0.6);
  scene.add(ledLight);

  // Shadow ground plane
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(6, 6),
    new THREE.ShadowMaterial({ opacity: 0.3 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.65;
  ground.receiveShadow = true;
  scene.add(ground);

  return { scene, camera, renderer, controls, ledLight };
}
