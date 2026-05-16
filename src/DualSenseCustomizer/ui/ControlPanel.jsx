/**
 * ControlPanel.jsx  —  Right-side control panel UI
 *
 * Pure React — zero Three.js here.
 * Receives cfg + callbacks as props, renders all the controls.
 */

import { useState } from "react";

export function ControlPanel({ cfg, PRESETS, onUpdate, onUpload, modelName, modelStatus }) {
  const [activeTab,    setActiveTab]    = useState("body");
  const [activePreset, setActivePreset] = useState("Classic PS5");

  function applyPreset(name) {
    setActivePreset(name);
    onUpdate({ ...PRESETS[name] });
  }

  function changeColor(key, value) {
    setActivePreset("Custom");
    onUpdate({ [key]: value });
  }

  const statusText = {
    idle:    "No model loaded — using built-in",
    loading: "⏳ Loading model…",
    ready:   `✅ ${modelName}`,
    error:   "❌ Failed to load — check console",
  }[modelStatus];

  const statusColor = {
    idle: "#555577", loading: "#9999dd", ready: "#44cc88", error: "#ff4466",
  }[modelStatus];

  return (
    <div style={s.panel}>

      {/* Header */}
      <div style={s.header}>
        <span style={s.headerTitle}>🎮 Customize</span>
        <span style={s.headerSub}>DualSense Studio</span>
      </div>

      {/* ── YOUR 3D MODEL ──────────────────────────────────────────────────── */}
      <Section label="3D MODEL">
        {/*
         * UPLOAD BUTTON — user picks a GLB file at runtime.
         * To load YOUR model automatically instead, set YOUR_MODEL_PATH
         * in hooks/useController.js — no need to upload every time.
         */}
        <label style={s.uploadBtn}>
          📁 Upload GLB / GLTF
          <input
            type="file"
            accept=".glb,.gltf"
            style={{ display: "none" }}
            onChange={(e) => e.target.files[0] && onUpload(e.target.files[0])}
          />
        </label>
        <div style={{ ...s.statusText, color: statusColor }}>{statusText}</div>
      </Section>

      {/* ── PRESETS ────────────────────────────────────────────────────────── */}
      <Section label="PRESETS">
        <div style={s.presetGrid}>
          {Object.entries(PRESETS).map(([name, t]) => (
            <button
              key={name}
              onClick={() => applyPreset(name)}
              style={{
                ...s.presetBtn,
                background:  activePreset === name ? "linear-gradient(135deg,#4455ff,#8833ff)" : "#1e1e35",
                borderColor: activePreset === name ? "#7766ff" : "#2a2a4a",
                color:       activePreset === name ? "#fff"    : "#8888bb",
              }}
            >
              <span style={{ ...s.dot, background: t.body }} />
              <span style={s.presetName}>{name}</span>
            </button>
          ))}
        </div>
      </Section>

      {/* ── TABS ───────────────────────────────────────────────────────────── */}
      <div style={s.tabs}>
        {["body", "buttons", "led"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              ...s.tab,
              color:        activeTab === tab ? "#ccccff" : "#555577",
              borderBottom: activeTab === tab ? "2px solid #7766ff" : "2px solid transparent",
            }}
          >
            {tab === "body" ? "BODY" : tab === "buttons" ? "BUTTONS" : "LED"}
          </button>
        ))}
      </div>

      {/* ── BODY TAB ───────────────────────────────────────────────────────── */}
      {activeTab === "body" && (
        <Section>
          <ColorRow label="Body Color"  value={cfg.body} onChange={(v) => changeColor("body", v)} />
          <ColorRow label="Grip Color"  value={cfg.grip} onChange={(v) => changeColor("grip", v)} />
          <div style={s.row}>
            <span style={s.rowLabel}>Skin Finish</span>
            <select
              value={cfg.skin}
              onChange={(e) => onUpdate({ skin: e.target.value })}
              style={s.select}
            >
              <option value="matte">Matte</option>
              <option value="glossy">Glossy</option>
            </select>
          </div>
        </Section>
      )}

      {/* ── BUTTONS TAB ────────────────────────────────────────────────────── */}
      {activeTab === "buttons" && (
        <Section>
          <ColorRow label="△ Triangle" value={cfg.tri} onChange={(v) => changeColor("tri", v)} />
          <ColorRow label="○ Circle"   value={cfg.cir} onChange={(v) => changeColor("cir", v)} />
          <ColorRow label="✕ Cross"    value={cfg.cro} onChange={(v) => changeColor("cro", v)} />
          <ColorRow label="□ Square"   value={cfg.sqr} onChange={(v) => changeColor("sqr", v)} />
        </Section>
      )}

      {/* ── LED TAB ────────────────────────────────────────────────────────── */}
      {activeTab === "led" && (
        <Section>
          <div style={s.row}>
            <span style={s.rowLabel}>LED Light Bar</span>
            <Toggle on={cfg.ledOn} onChange={(v) => onUpdate({ ledOn: v })} />
          </div>
          <ColorRow label="LED Color" value={cfg.led} onChange={(v) => onUpdate({ led: v })} />
          <div>
            <div style={{ ...s.row, marginBottom: 6 }}>
              <span style={s.rowLabel}>Intensity</span>
              <span style={{ fontSize: 11, color: "#7766ff", fontWeight: 600 }}>
                {cfg.ledInt.toFixed(1)}
              </span>
            </div>
            <input
              type="range" min="0.1" max="4" step="0.1"
              value={cfg.ledInt}
              onChange={(e) => onUpdate({ ledInt: parseFloat(e.target.value) })}
              style={s.slider}
            />
          </div>
        </Section>
      )}

      <div style={s.hint}>🖱 Drag · Scroll to zoom</div>
    </div>
  );
}

// ── Small reusable sub-components ─────────────────────────────────────────────

function Section({ label, children }) {
  return (
    <div style={s.section}>
      {label && <div style={s.sectionLabel}>{label}</div>}
      {children}
    </div>
  );
}

function ColorRow({ label, value, onChange }) {
  return (
    <div style={s.row}>
      <span style={s.rowLabel}>{label}</span>
      <label style={s.swatchWrap}>
        <div style={{ ...s.swatch, background: value }} />
        <input
          type="color" value={value}
          onChange={(e) => onChange(e.target.value)}
          style={{ position: "absolute", opacity: 0, width: 0, height: 0 }}
        />
      </label>
    </div>
  );
}

function Toggle({ on, onChange }) {
  return (
    <button
      onClick={() => onChange(!on)}
      style={{
        ...s.toggleTrack,
        background: on ? "#4488ff" : "#1e1e35",
        boxShadow:  on ? "0 0 10px #4488ff66" : "none",
        border:     on ? "1px solid #4488ff" : "1px solid #333355",
      }}
    >
      <div style={{ ...s.toggleThumb, transform: on ? "translateX(20px)" : "translateX(2px)" }} />
    </button>
  );
}

// ── Styles ─────────────────────────────────────────────────────────────────────
const s = {
  panel: {
    width: "100%",
    height: "100%",
    background: "#0d0d1f",
    borderLeft: "1px solid #1e1e38",
    overflowY: "auto",
    fontFamily: "'Segoe UI', system-ui, sans-serif",
    display: "flex",
    flexDirection: "column",
  },
  header: {
    padding: "18px 18px 14px",
    borderBottom: "1px solid #1a1a30",
    display: "flex",
    alignItems: "baseline",
    gap: 10,
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: 700,
    color: "#ccccff",
    letterSpacing: "0.04em",
  },
  headerSub: {
    fontSize: 10,
    color: "#444466",
    letterSpacing: "0.1em",
    textTransform: "uppercase",
  },
  section: {
    padding: "12px 16px",
    borderBottom: "1px solid #141428",
  },
  sectionLabel: {
    fontSize: 9,
    letterSpacing: "0.14em",
    color: "#444466",
    fontWeight: 700,
    marginBottom: 8,
    textTransform: "uppercase",
  },
  presetGrid: {
    display: "flex",
    flexDirection: "column",
    gap: 4,
  },
  presetBtn: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    width: "100%",
    padding: "7px 10px",
    borderRadius: 8,
    border: "1px solid #2a2a4a",
    fontSize: 12,
    cursor: "pointer",
    fontWeight: 500,
    textAlign: "left",
    transition: "all 0.15s",
  },
  presetName: {
    fontSize: 12,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: "50%",
    border: "1px solid #ffffff22",
    flexShrink: 0,
  },
  tabs: {
    display: "flex",
    borderBottom: "1px solid #141428",
  },
  tab: {
    flex: 1,
    padding: "10px 0",
    background: "none",
    border: "none",
    fontSize: 10,
    cursor: "pointer",
    letterSpacing: "0.08em",
    fontWeight: 700,
    transition: "all 0.15s",
  },
  row: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  rowLabel: {
    fontSize: 12,
    color: "#8888aa",
    fontWeight: 500,
  },
  swatchWrap: {
    position: "relative",
    display: "flex",
    alignItems: "center",
    cursor: "pointer",
  },
  swatch: {
    width: 28,
    height: 28,
    borderRadius: 6,
    border: "2px solid #2a2a4a",
    transition: "border-color 0.15s",
  },
  select: {
    background: "#13132a",
    color: "#aaaacc",
    border: "1px solid #2a2a4a",
    borderRadius: 6,
    padding: "5px 8px",
    fontSize: 12,
    cursor: "pointer",
  },
  slider: {
    width: "100%",
    accentColor: "#7766ff",
    cursor: "pointer",
    marginBottom: 2,
  },
  toggleTrack: {
    width: 44,
    height: 24,
    borderRadius: 12,
    cursor: "pointer",
    position: "relative",
    transition: "all 0.2s",
    padding: 0,
    flexShrink: 0,
  },
  toggleThumb: {
    position: "absolute",
    top: 2,
    width: 20,
    height: 20,
    borderRadius: "50%",
    background: "#fff",
    transition: "transform 0.2s",
    boxShadow: "0 1px 4px #00000055",
  },
  uploadBtn: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    width: "100%",
    padding: "10px",
    borderRadius: 8,
    border: "1px dashed #2a2a4a",
    background: "#0a0a1a",
    color: "#7777aa",
    fontSize: 12,
    cursor: "pointer",
    fontWeight: 500,
    transition: "all 0.15s",
    boxSizing: "border-box",
  },
  statusText: {
    fontSize: 11,
    marginTop: 7,
    textAlign: "center",
    minHeight: 16,
  },
  hint: {
    textAlign: "center",
    fontSize: 10,
    color: "#333355",
    padding: "10px 0 12px",
    marginTop: "auto",
    letterSpacing: "0.05em",
  },
};
