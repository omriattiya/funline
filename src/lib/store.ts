import { create } from "zustand";
import { nanoid } from "nanoid";
import { Timeline, TimelinePoint, TimelineStyle, StyleMode } from "./types";
import { getDefaultTemplate, templateToStyle, getTemplate } from "./templates";

type HistoryEntry = {
  points: TimelinePoint[];
  title: string;
  style: TimelineStyle;
};

type TimelineStore = {
  timeline: Timeline;
  history: HistoryEntry[];
  historyIndex: number;

  // Point actions
  addPoint: (point?: Partial<TimelinePoint>) => void;
  updatePoint: (id: string, updates: Partial<TimelinePoint>) => void;
  removePoint: (id: string) => void;
  reorderPoints: (fromIndex: number, toIndex: number) => void;

  // Style actions
  setStyle: (style: Partial<TimelineStyle>) => void;
  setTemplate: (templateId: string) => void;
  setMode: (mode: StyleMode) => void;

  // Timeline actions
  setTitle: (title: string) => void;
  loadTimeline: (timeline: Timeline) => void;
  newTimeline: (mode?: StyleMode) => void;

  // History actions
  undo: () => void;
  redo: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;
};

function createDefaultTimeline(mode: StyleMode = "professional"): Timeline {
  const template = getDefaultTemplate(mode);
  return {
    id: nanoid(),
    title: "My Timeline",
    points: [],
    style: templateToStyle(template),
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
}

function pushHistory(
  history: HistoryEntry[],
  historyIndex: number,
  entry: HistoryEntry
): { history: HistoryEntry[]; historyIndex: number } {
  const newHistory = history.slice(0, historyIndex + 1);
  newHistory.push(entry);
  if (newHistory.length > 50) newHistory.shift();
  return { history: newHistory, historyIndex: newHistory.length - 1 };
}

export const useTimelineStore = create<TimelineStore>((set, get) => ({
  timeline: createDefaultTimeline(),
  history: [],
  historyIndex: -1,

  addPoint: (partial) => {
    const state = get();
    const point: TimelinePoint = {
      id: nanoid(),
      label: partial?.label ?? `Event ${state.timeline.points.length + 1}`,
      date: partial?.date ?? "",
      description: partial?.description,
      icon: partial?.icon,
      value: partial?.value,
      color: partial?.color,
    };
    const newPoints = [...state.timeline.points, point];
    const hist = pushHistory(state.history, state.historyIndex, {
      points: state.timeline.points,
      title: state.timeline.title,
      style: state.timeline.style,
    });
    set({
      timeline: { ...state.timeline, points: newPoints, updatedAt: Date.now() },
      ...hist,
    });
  },

  updatePoint: (id, updates) => {
    const state = get();
    const hist = pushHistory(state.history, state.historyIndex, {
      points: state.timeline.points,
      title: state.timeline.title,
      style: state.timeline.style,
    });
    set({
      timeline: {
        ...state.timeline,
        points: state.timeline.points.map((p) =>
          p.id === id ? { ...p, ...updates } : p
        ),
        updatedAt: Date.now(),
      },
      ...hist,
    });
  },

  removePoint: (id) => {
    const state = get();
    const hist = pushHistory(state.history, state.historyIndex, {
      points: state.timeline.points,
      title: state.timeline.title,
      style: state.timeline.style,
    });
    set({
      timeline: {
        ...state.timeline,
        points: state.timeline.points.filter((p) => p.id !== id),
        updatedAt: Date.now(),
      },
      ...hist,
    });
  },

  reorderPoints: (fromIndex, toIndex) => {
    const state = get();
    const hist = pushHistory(state.history, state.historyIndex, {
      points: state.timeline.points,
      title: state.timeline.title,
      style: state.timeline.style,
    });
    const pts = [...state.timeline.points];
    const [moved] = pts.splice(fromIndex, 1);
    pts.splice(toIndex, 0, moved);
    set({
      timeline: { ...state.timeline, points: pts, updatedAt: Date.now() },
      ...hist,
    });
  },

  setStyle: (updates) => {
    const state = get();
    const hist = pushHistory(state.history, state.historyIndex, {
      points: state.timeline.points,
      title: state.timeline.title,
      style: state.timeline.style,
    });
    set({
      timeline: {
        ...state.timeline,
        style: { ...state.timeline.style, ...updates },
        updatedAt: Date.now(),
      },
      ...hist,
    });
  },

  setTemplate: (templateId) => {
    const template = getTemplate(templateId);
    if (!template) return;
    const state = get();
    const hist = pushHistory(state.history, state.historyIndex, {
      points: state.timeline.points,
      title: state.timeline.title,
      style: state.timeline.style,
    });
    const logo = state.timeline.style.logo;
    set({
      timeline: {
        ...state.timeline,
        style: { ...templateToStyle(template), logo },
        updatedAt: Date.now(),
      },
      ...hist,
    });
  },

  setMode: (mode) => {
    const template = getDefaultTemplate(mode);
    const state = get();
    const hist = pushHistory(state.history, state.historyIndex, {
      points: state.timeline.points,
      title: state.timeline.title,
      style: state.timeline.style,
    });
    const logo = state.timeline.style.logo;
    set({
      timeline: {
        ...state.timeline,
        style: { ...templateToStyle(template), logo },
        updatedAt: Date.now(),
      },
      ...hist,
    });
  },

  setTitle: (title) => {
    const state = get();
    set({
      timeline: { ...state.timeline, title, updatedAt: Date.now() },
    });
  },

  loadTimeline: (timeline) => {
    set({ timeline, history: [], historyIndex: -1 });
  },

  newTimeline: (mode) => {
    set({
      timeline: createDefaultTimeline(mode ?? "professional"),
      history: [],
      historyIndex: -1,
    });
  },

  undo: () => {
    const state = get();
    if (state.historyIndex < 0) return;
    const entry = state.history[state.historyIndex];
    set({
      timeline: {
        ...state.timeline,
        points: entry.points,
        title: entry.title,
        style: entry.style,
        updatedAt: Date.now(),
      },
      historyIndex: state.historyIndex - 1,
    });
  },

  redo: () => {
    const state = get();
    if (state.historyIndex >= state.history.length - 1) return;
    const nextIndex = state.historyIndex + 2;
    if (nextIndex < state.history.length) {
      const entry = state.history[nextIndex];
      set({
        timeline: {
          ...state.timeline,
          points: entry.points,
          title: entry.title,
          style: entry.style,
          updatedAt: Date.now(),
        },
        historyIndex: state.historyIndex + 1,
      });
    } else {
      set({ historyIndex: state.historyIndex + 1 });
    }
  },

  canUndo: () => get().historyIndex >= 0,
  canRedo: () => get().historyIndex < get().history.length - 1,
}));
