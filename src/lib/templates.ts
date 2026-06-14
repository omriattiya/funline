import { TemplateConfig, StyleMode, TimelineStyle } from "./types";

const templates: TemplateConfig[] = [
  // Professional
  {
    id: "pro-minimal",
    name: "Minimal",
    mode: "professional",
    palette: ["#1e293b", "#334155", "#64748b", "#94a3b8", "#cbd5e1"],
    fontFamily: "'Geist', system-ui, sans-serif",
    accentColor: "#2563eb",
    backgroundColor: "#ffffff",
    connectorStyle: "solid",
    pointShape: "circle",
    axisColor: "#cbd5e1",
  },
  {
    id: "pro-corporate",
    name: "Corporate",
    mode: "professional",
    palette: ["#0f172a", "#1e3a5f", "#2563eb", "#3b82f6", "#93c5fd"],
    fontFamily: "'Geist', system-ui, sans-serif",
    accentColor: "#0f172a",
    backgroundColor: "#f8fafc",
    connectorStyle: "solid",
    pointShape: "square",
    axisColor: "#94a3b8",
  },
  {
    id: "pro-dark",
    name: "Executive Dark",
    mode: "professional",
    palette: ["#f8fafc", "#e2e8f0", "#94a3b8", "#64748b", "#475569"],
    fontFamily: "'Geist', system-ui, sans-serif",
    accentColor: "#38bdf8",
    backgroundColor: "#0f172a",
    connectorStyle: "solid",
    pointShape: "diamond",
    axisColor: "#334155",
  },

  // Educational
  {
    id: "edu-classic",
    name: "Classic",
    mode: "educational",
    palette: ["#7c3aed", "#2563eb", "#0891b2", "#059669", "#d97706"],
    fontFamily: "'Geist', system-ui, sans-serif",
    accentColor: "#7c3aed",
    backgroundColor: "#fefce8",
    connectorStyle: "dashed",
    pointShape: "circle",
    axisColor: "#a3a3a3",
  },
  {
    id: "edu-chalkboard",
    name: "Chalkboard",
    mode: "educational",
    palette: ["#fbbf24", "#34d399", "#60a5fa", "#f472b6", "#a78bfa"],
    fontFamily: "'Geist', system-ui, sans-serif",
    accentColor: "#fbbf24",
    backgroundColor: "#1a2e1a",
    connectorStyle: "dashed",
    pointShape: "circle",
    axisColor: "#4ade80",
  },
  {
    id: "edu-notebook",
    name: "Notebook",
    mode: "educational",
    palette: ["#dc2626", "#2563eb", "#16a34a", "#9333ea", "#ea580c"],
    fontFamily: "'Geist', system-ui, sans-serif",
    accentColor: "#2563eb",
    backgroundColor: "#fffbeb",
    connectorStyle: "solid",
    pointShape: "circle",
    axisColor: "#d6d3d1",
  },

  // Fun
  {
    id: "fun-neon",
    name: "Neon Glow",
    mode: "fun",
    palette: ["#f0abfc", "#c084fc", "#818cf8", "#38bdf8", "#2dd4bf"],
    fontFamily: "'Geist', system-ui, sans-serif",
    accentColor: "#e879f9",
    backgroundColor: "#0a0a0a",
    connectorStyle: "dotted",
    pointShape: "star",
    axisColor: "#6366f1",
  },
  {
    id: "fun-candy",
    name: "Candy Pop",
    mode: "fun",
    palette: ["#f43f5e", "#f97316", "#eab308", "#22c55e", "#6366f1"],
    fontFamily: "'Geist', system-ui, sans-serif",
    accentColor: "#f43f5e",
    backgroundColor: "#fdf2f8",
    connectorStyle: "dotted",
    pointShape: "star",
    axisColor: "#f9a8d4",
  },
  {
    id: "fun-retro",
    name: "Retro Wave",
    mode: "fun",
    palette: ["#ff6b6b", "#feca57", "#48dbfb", "#ff9ff3", "#54a0ff"],
    fontFamily: "'Geist', system-ui, sans-serif",
    accentColor: "#ff6b6b",
    backgroundColor: "#2d1b69",
    connectorStyle: "solid",
    pointShape: "diamond",
    axisColor: "#8b5cf6",
  },
];

export function getTemplatesByMode(mode: StyleMode): TemplateConfig[] {
  return templates.filter((t) => t.mode === mode);
}

export function getTemplate(id: string): TemplateConfig | undefined {
  return templates.find((t) => t.id === id);
}

export function getDefaultTemplate(mode: StyleMode): TemplateConfig {
  return getTemplatesByMode(mode)[0];
}

export function templateToStyle(template: TemplateConfig): TimelineStyle {
  return {
    mode: template.mode,
    template: template.id,
    palette: template.palette,
    fontFamily: template.fontFamily,
    accentColor: template.accentColor,
    backgroundColor: template.backgroundColor,
    connectorStyle: template.connectorStyle,
    pointShape: template.pointShape,
    axisColor: template.axisColor,
  };
}

export { templates };
