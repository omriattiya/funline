import { Timeline, TimelinePoint } from "./types";
import { getDefaultTemplate, templateToStyle, getTemplate } from "./templates";

const projectPoints: TimelinePoint[] = [
  { id: "ex1", label: "Kickoff", date: "Jan 2024", icon: "🚀", description: "Project initiated" },
  { id: "ex2", label: "Design", date: "Feb 2024", icon: "🎨", description: "UI/UX finalized" },
  { id: "ex3", label: "Development", date: "Apr 2024", icon: "💻", description: "Core build" },
  { id: "ex4", label: "Beta Launch", date: "Jul 2024", icon: "🧪", description: "User testing" },
  { id: "ex5", label: "Go Live", date: "Sep 2024", icon: "✅", description: "Public release" },
];

const historyPoints: TimelinePoint[] = [
  { id: "h1", label: "Ancient Era", date: "3000 BC", icon: "🏛️" },
  { id: "h2", label: "Classical Age", date: "500 BC", icon: "📜" },
  { id: "h3", label: "Renaissance", date: "1400 AD", icon: "🎭" },
  { id: "h4", label: "Industrial Rev.", date: "1760 AD", icon: "⚙️" },
  { id: "h5", label: "Digital Age", date: "1970 AD", icon: "💡" },
];

const memePoints: TimelinePoint[] = [
  { id: "m1", label: "Had an idea", date: "Monday", icon: "💡" },
  { id: "m2", label: "Started coding", date: "Tuesday", icon: "⌨️" },
  { id: "m3", label: "It works!", date: "Wednesday", icon: "🎉" },
  { id: "m4", label: "It broke", date: "Thursday", icon: "😱" },
  { id: "m5", label: "Ship it anyway", date: "Friday", icon: "🚢" },
];

export const exampleTimelines: Timeline[] = [
  {
    id: "example-pro",
    title: "Product Launch Roadmap",
    points: projectPoints,
    style: templateToStyle(getDefaultTemplate("professional")),
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
  {
    id: "example-edu",
    title: "Journey Through History",
    points: historyPoints,
    style: templateToStyle(getTemplate("edu-classic")!),
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
  {
    id: "example-fun",
    title: "A Developer's Week",
    points: memePoints,
    style: templateToStyle(getTemplate("fun-candy")!),
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
];
