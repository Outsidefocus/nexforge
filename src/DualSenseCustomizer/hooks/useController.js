/**
 * useController.js  —  React hook that owns ALL Three.js state
 * ─────────────────────────────────────────────────────────────────────────────
 * The UI components (DualSenseCustomizer, ControlPanel) know nothing about
 * Three.js. This hook is the only place Three.js lives.
 *
 * ═══════════════════════════════════════════════════════════════
 *  HOW TO LOAD YOUR OWN 3D MODEL (GLB / GLTF)
 * ═══════════════════════════════════════════════════════════════
 *
 *  Option A — Load from your project files (recommended):
 *  ───────────────────────────────────────────────────────
 *  1. Put your .glb file in your project's /public folder:
 *       your-project/public/controller.glb
 *
 *  2. Find the line that says:
 *       const YOUR_MODEL_PATH = null;
 *     Change it to:
 *       const YOUR_MODEL_PATH = "/controller.glb";
 *
 *  3. Done — it loads automatically on startup.
 *
 *  Option B — Let the user upload at runtime:
 *  ──────────────────────────────────────────
 *  Leave YOUR_MODEL_PATH as null.
 *  The panel shows an upload button so the user picks their own file.
 *
 *  Option C — Both (file path + allow user to swap):
 *  ──────────────────────────────────────────────────
 *  Set YOUR_MODEL_PATH to load yours by default.
 *  The upload button still works and will replace it.
 *
 * ═══════════════════════════════════════════════════════════════
 */

import { useState, useEffect, useRef, useCallback } from "react";
import * as THREE from "three";
import { GLTFLoader }  from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { buildScene }      from "../lib/buildScene.js";
import { buildController } from "../lib/buildController.js";
import { applyTheme }      from "../lib/applyTheme.js";
import { PRESETS, DEFAULT_PRESET } from "../lib/presets.js";

// ─────────────────────────────────────────────────────────────────────────────
//  ↓↓↓  SET YOUR MODEL PATH HERE  ↓↓↓
//
//  null          = use built-in procedural controller
//  "/model.glb"  = load from /public/model.glb in your project

//
const YOUR_MODEL_PATH = "/public/ps5_controller.glb";
//
//  ↑↑↑  SET YOUR MODEL PATH HERE  ↑↑↑
// ─────────────────────────────────────────────────────────────────────────────

export function useController(canvasRef) {
  const [cfg, setCfg]             = useState({ ...PRESETS[DEFAULT_PRESET] });
  const [modelName, setModelName] = useState(null);
  const [modelStatus, setModelStatus] = useState(YOUR_MODEL_PATH ? "loading" : "idle");

  // Three.js refs — mutations here never cause re-renders
  const sceneRef      = useRef(null);
  const cameraRef     = useRef(null);
  const rendererRef   = useRef(null);
  const controlsRef   = useRef(null);
  const ledLightRef   = useRef(null);
  const controllerRef = useRef(null);
  const matsRef       = useRef(null);
  const btnDefsRef    = useRef(null);
  const btnMeshesRef  = useRef(null);
  const userModelRef  = useRef(null);
  const cfgRef        = useRef(cfg);
  const rafRef        = useRef(null);

  useEffect(() => { cfgRef.current = cfg; }, [cfg]);

  // Shared GLTF loader (reused for both auto-load and user upload)
  function makeLoader() {
    const draco = new DRACOLoader();
    draco.setDecoderPath("https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/libs/draco/");
    const loader = new GLTFLoader();
    loader.setDRACOLoader(draco);
    return loader;
  }

  // Core load function — used by both auto-load and user upload
  function loadGLB(urlOrObjectUrl, fileName, onDone) {
    const loader = makeLoader();
    loader.load(
      urlOrObjectUrl,
      (gltf) => {
        const scene = sceneRef.current;
        if (!scene) return;

        // Remove old user model if any
        if (userModelRef.current) {
          scene.remove(userModelRef.current);
          userModelRef.current = null;
        }

        const model = gltf.scene;

        // Auto-fit: scale so largest dimension = 1.4 units
        const box  = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        box.getSize(size);
        model.scale.setScalar(1.4 / Math.max(size.x, size.y, size.z));

        // Auto-center at origin
        box.setFromObject(model);
        const center = new THREE.Vector3();
        box.getCenter(center);
        model.position.sub(center);

        model.traverse((n) => {
          if (n.isMesh) { n.castShadow = true; n.receiveShadow = true; }
        });

        scene.add(model);
        userModelRef.current = model;

        // Hide the built-in procedural controller
        if (controllerRef.current) controllerRef.current.visible = false;

        // Apply current color theme to the loaded model
        applyTheme(
          cfgRef.current,
          matsRef.current,
          btnDefsRef.current,
          ledLightRef.current,
          model
        );

        setModelName(fileName);
        setModelStatus("ready");
        if (onDone) onDone();
      },
      undefined,
      (err) => {
        console.error("GLB load error:", err);
        setModelStatus("error");
      }
    );
  }

  // ── Boot Three.js once the canvas element is mounted ─────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const { scene, camera, renderer, controls, ledLight } = buildScene(canvas);
    sceneRef.current    = scene;
    cameraRef.current   = camera;
    rendererRef.current = renderer;
    controlsRef.current = controls;
    ledLightRef.current = ledLight;

    const { controller, mats, btnDefs, btnMeshes } = buildController(scene);
    controllerRef.current = controller;
    matsRef.current       = mats;
    btnDefsRef.current    = btnDefs;
    btnMeshesRef.current  = btnMeshes;

    applyTheme(cfgRef.current, mats, btnDefs, ledLight, null);

    // Auto-load YOUR_MODEL_PATH if set
    if (YOUR_MODEL_PATH) {
      loadGLB(YOUR_MODEL_PATH, YOUR_MODEL_PATH.split("/").pop());
    }

    // Keep canvas size in sync with its container
    const ro = new ResizeObserver(() => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w === 0 || h === 0) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    });
    ro.observe(canvas);

    // Render loop
    const clock = new THREE.Clock();
    let time = 0;
    function animate() {
      rafRef.current = requestAnimationFrame(animate);
      time += clock.getDelta();
      controls.update();

      // Ensure button materials stay in sync with LED state (no hover)
      btnDefs.forEach(({ key }) => {
        const mesh = btnMeshes[key];
        mats[key].emissiveIntensity = cfgRef.current.ledOn ? 0.35 : 0;
        mesh.scale.lerp(new THREE.Vector3(1, 1, 1), 0.2);
      });

      // Idle float animation
      const target = userModelRef.current || controller;
      target.position.y = Math.sin(time * 0.7) * 0.015;
      if (!userModelRef.current) {
        controller.rotation.y = Math.sin(time * 0.3) * 0.03;
      }

      renderer.render(scene, camera);
    }
    animate();

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      renderer.dispose();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canvasRef]);

  // Called by every color/skin/LED control in the panel
  const updateConfig = useCallback((patch) => {
    setCfg((prev) => {
      const next = { ...prev, ...patch };
      if (matsRef.current && btnDefsRef.current && ledLightRef.current) {
        applyTheme(next, matsRef.current, btnDefsRef.current, ledLightRef.current, userModelRef.current);
      }
      return next;
    });
  }, []);

  // Called when the user picks a file from the upload button
  const uploadModel = useCallback((file) => {
    if (!file || !sceneRef.current) return;
    setModelStatus("loading");
    const url = URL.createObjectURL(file);
    loadGLB(url, file.name, () => URL.revokeObjectURL(url));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { cfg, updateConfig, uploadModel, modelName, modelStatus, PRESETS };
}
