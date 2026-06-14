export type TimelinePoint = {
  id: string;
  label: string;
  date: string;
  description?: string;
  icon?: string;
  value?: number;
  color?: string;
};

export type StyleMode = "professional" | "educational" | "fun";

export type ConnectorStyle = "solid" | "dashed" | "dotted";
export type PointShape = "circle" | "diamond" | "square" | "star";

export type TemplateConfig = {
  id: string;
  name: string;
  mode: StyleMode;
  palette: string[];
  fontFamily: string;
  accentColor: string;
  backgroundColor: string;
  connectorStyle: ConnectorStyle;
  pointShape: PointShape;
  axisColor: string;
};

export type TimelineStyle = {
  mode: StyleMode;
  template: string;
  palette: string[];
  fontFamily: string;
  accentColor: string;
  backgroundColor: string;
  connectorStyle: ConnectorStyle;
  pointShape: PointShape;
  axisColor: string;
  logo?: string;
};

export type Timeline = {
  id: string;
  title: string;
  points: TimelinePoint[];
  style: TimelineStyle;
  createdAt: number;
  updatedAt: number;
};

export type ExportSize = {
  id: string;
  label: string;
  width: number;
  height: number;
};

export const EXPORT_SIZES: ExportSize[] = [
  { id: "presentation", label: "Presentation (16:9)", width: 1920, height: 1080 },
  { id: "social", label: "Social Post (1:1)", width: 1080, height: 1080 },
  { id: "a4", label: "A4 Landscape", width: 1123, height: 794 },
  { id: "letter", label: "Letter Landscape", width: 1100, height: 850 },
];
