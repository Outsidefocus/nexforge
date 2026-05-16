/**
 * DualSenseCustomizer.jsx  —  THE ONE COMPONENT TO IMPORT
 * ─────────────────────────────────────────────────────────────────────────────
 *
 * USAGE — drop into any page in your project:
 *
 *   import DualSenseCustomizer from "./DualSenseCustomizer/DualSenseCustomizer";
 *
 *   // Full width, auto height (fits in your page flow):
 *   <DualSenseCustomizer />
 *
 *   // Fixed size:
 *   <DualSenseCustomizer height="600px" />
 *
 * LAYOUT:
 *   Desktop  →  3D viewer on the LEFT  |  controls panel on the RIGHT
 *   Mobile   →  3D viewer on TOP       |  controls panel on the BOTTOM
 *
 * TO LOAD YOUR OWN 3D MODEL:
 *   Open  hooks/useController.js  and set:
 *     const YOUR_MODEL_PATH = "/your-model.glb";
 *   (put the .glb file in your /public folder)
 *
 * REQUIREMENTS:
 *   npm install three
 *
 * NEXT.JS:
 *   Add  "use client";  at the top of the file that imports this component.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { useRef } from "react";
import { useController } from "./hooks/useController.js";
import { ControlPanel }  from "./ui/ControlPanel.jsx";

export default function DualSenseCustomizer({ height = "560px" }) {
  const canvasRef = useRef(null);

  const { cfg, updateConfig, uploadModel, modelName, modelStatus, PRESETS } =
    useController(canvasRef);

  return (
    <>
      {/* Inject responsive CSS once via a style tag */}
      <style>{`
        .dsc-root {
          display: flex;
          flex-direction: row;
          width: 100%;
          height: ${height};
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid #1e1e38;
          box-shadow: 0 8px 40px #00000066;
          font-family: 'Segoe UI', system-ui, sans-serif;
          background: #0c0c1a;
        }

        /* 3D viewer — takes remaining space on the left */
        .dsc-viewer {
          flex: 1;
          min-width: 0;
          position: relative;
          background: #0c0c1a;
        }
        .dsc-canvas {
          display: block;
          width: 100%;
          height: 100%;
        }

        /* Drag hint badge inside the 3D area */
        .dsc-hint {
          position: absolute;
          bottom: 14px;
          left: 50%;
          transform: translateX(-50%);
          background: rgba(10, 10, 28, 0.75);
          border: 1px solid #1e1e38;
          border-radius: 20px;
          padding: 5px 14px;
          font-size: 10px;
          color: #444466;
          pointer-events: none;
          white-space: nowrap;
          letter-spacing: 0.06em;
        }

        /* Control panel — fixed width on desktop */
        .dsc-panel {
          width: 260px;
          flex-shrink: 0;
          overflow-y: auto;
          background: #0d0d1f;
        }

        /* ── Mobile: stack vertically ─────────────────────────────────────── */
        @media (max-width: 640px) {
          .dsc-root {
            flex-direction: column;
            height: auto;
            border-radius: 12px;
          }
          .dsc-viewer {
            width: 100%;
            height: 280px;
            flex: none;
          }
          .dsc-panel {
            width: 100%;
            max-height: 420px;
            border-left: none;
            border-top: 1px solid #1e1e38;
          }
        }

        /* ── Tablet: narrower panel ───────────────────────────────────────── */
        @media (min-width: 641px) and (max-width: 900px) {
          .dsc-panel {
            width: 220px;
          }
        }
      `}</style>

      <div className="dsc-root">

        {/* ── LEFT: 3D Canvas ──────────────────────────────────────────────── */}
        <div className="dsc-viewer">
          <canvas ref={canvasRef} className="dsc-canvas" />
          <div className="dsc-hint">🖱 Drag to rotate · Scroll to zoom</div>
        </div>

        {/* ── RIGHT: Control Panel ─────────────────────────────────────────── */}
        <div className="dsc-panel">
          <ControlPanel
            cfg={cfg}
            PRESETS={PRESETS}
            onUpdate={updateConfig}
            onUpload={uploadModel}
            modelName={modelName}
            modelStatus={modelStatus}
          />
        </div>

      </div>
    </>
  );
}
