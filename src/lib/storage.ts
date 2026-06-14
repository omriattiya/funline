import { Timeline } from "./types";

const STORAGE_KEY = "funline_timelines";
const CURRENT_KEY = "funline_current";

export function getSavedTimelines(): Timeline[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveTimeline(timeline: Timeline): void {
  const timelines = getSavedTimelines();
  const idx = timelines.findIndex((t) => t.id === timeline.id);
  if (idx >= 0) {
    timelines[idx] = timeline;
  } else {
    timelines.unshift(timeline);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(timelines));
}

export function deleteTimeline(id: string): void {
  const timelines = getSavedTimelines().filter((t) => t.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(timelines));
}

export function setCurrentTimelineId(id: string): void {
  localStorage.setItem(CURRENT_KEY, id);
}

export function getCurrentTimelineId(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(CURRENT_KEY);
}
