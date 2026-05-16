# DualSenseCustomizer

A drop-in React component — 3D viewer on the left, controls on the right.
Mobile-responsive. Zero config to get started.

---

## Setup

```bash
npm install three
```

Copy the `DualSenseCustomizer/` folder anywhere inside your `src/`.

---

## Use it in any page

```jsx
import DualSenseCustomizer from "./DualSenseCustomizer/DualSenseCustomizer";

export default function MyPage() {
  return (
    <div style={{ padding: 32 }}>
      <h1>Controller Customizer</h1>
      <DualSenseCustomizer />
    </div>
  );
}
```

### Props

| Prop     | Default   | Description             |
|----------|-----------|-------------------------|
| `height` | `"560px"` | Height of the component |

```jsx
<DualSenseCustomizer height="700px" />
```

---

## Load YOUR own 3D model

### Automatic (loads on startup)

1. Put your `.glb` file in your project's `/public` folder:
   ```
   your-project/
   └── public/
       └── controller.glb   ← your file here
   ```

2. Open `hooks/useController.js` — find this line near the top:
   ```js
   const YOUR_MODEL_PATH = null;
   ```
   Change it to:
   ```js
   const YOUR_MODEL_PATH = "/controller.glb";
   ```

3. Save. Done — your model loads automatically every time.

### Manual (user picks file at runtime)

Leave `YOUR_MODEL_PATH = null`.
The panel shows an **Upload GLB / GLTF** button.

---

## Map colors to your model's parts

After loading your GLB, open `lib/applyTheme.js`.

**Step 1** — Find material names. Uncomment:
```js
console.log("GLB material:", name);
```
Open DevTools → Console → upload your model → note the names printed.

**Step 2** — Add mappings (using your actual material names):
```js
if (name.includes("Body"))     { mat.color.set(cfg.body); return; }
if (name.includes("Grip"))     { mat.color.set(cfg.grip); return; }
if (name.includes("Triangle")) { mat.color.set(cfg.tri);  return; }
if (name.includes("Circle"))   { mat.color.set(cfg.cir);  return; }
if (name.includes("Cross"))    { mat.color.set(cfg.cro);  return; }
if (name.includes("Square"))   { mat.color.set(cfg.sqr);  return; }
if (name.includes("LED")) {
  mat.emissive.set(cfg.led);
  mat.emissiveIntensity = cfg.ledOn ? cfg.ledInt : 0;
  return;
}
```

---

## Add a custom theme

Open `lib/presets.js` and add an entry at the bottom:

```js
"Volcanic Red": {
  body: "#1a0000", grip: "#0d0000",
  tri: "#ff4400",  cir: "#ff2200", cro: "#ff6600", sqr: "#ff0000",
  led: "#ff2200",  ledInt: 2.5, ledOn: true, skin: "glossy",
},
```

It appears in the Presets list automatically.

---

## File map

```
DualSenseCustomizer/
├── DualSenseCustomizer.jsx   ← Import this. Layout: 3D left, panel right.
├── hooks/
│   └── useController.js      ← All Three.js logic. SET YOUR_MODEL_PATH HERE.
├── lib/
│   ├── presets.js            ← Color themes. ADD YOUR THEMES HERE.
│   ├── buildScene.js         ← Renderer, camera, lights.
│   ├── buildController.js    ← Fallback procedural geometry.
│   └── applyTheme.js         ← Color → material mapping. MAP YOUR GLB HERE.
└── ui/
    └── ControlPanel.jsx      ← Panel UI only. No Three.js.
```

---

## Next.js

Add `"use client"` at the top of any file that imports this component:

```jsx
"use client";
import DualSenseCustomizer from "./DualSenseCustomizer/DualSenseCustomizer";
```
