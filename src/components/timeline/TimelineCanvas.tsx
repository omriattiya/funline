"use client";

import { forwardRef } from "react";
import { TimelinePoint as TPoint, TimelineStyle, PointShape } from "@/lib/types";

type Props = {
  points: TPoint[];
  style: TimelineStyle;
  title: string;
  width?: number;
  height?: number;
};

const PADDING_X = 100;
const PADDING_TOP = 100;
const AXIS_Y_RATIO = 0.55;

function getTextColor(bg: string): string {
  if (!bg || bg === "transparent") return "#000000";
  const hex = bg.replace("#", "");
  if (hex.length < 6) return "#000000";
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? "#1e293b" : "#f1f5f9";
}

function renderPointShape(
  shape: PointShape,
  cx: number,
  cy: number,
  size: number,
  fill: string,
  stroke: string
) {
  switch (shape) {
    case "diamond":
      return (
        <polygon
          points={`${cx},${cy - size} ${cx + size},${cy} ${cx},${cy + size} ${cx - size},${cy}`}
          fill={fill}
          stroke={stroke}
          strokeWidth={2}
        />
      );
    case "square":
      return (
        <rect
          x={cx - size}
          y={cy - size}
          width={size * 2}
          height={size * 2}
          rx={3}
          fill={fill}
          stroke={stroke}
          strokeWidth={2}
        />
      );
    case "star": {
      const pts: string[] = [];
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? size : size * 0.5;
        const angle = (Math.PI / 5) * i - Math.PI / 2;
        pts.push(`${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`);
      }
      return (
        <polygon
          points={pts.join(" ")}
          fill={fill}
          stroke={stroke}
          strokeWidth={2}
        />
      );
    }
    default:
      return (
        <circle cx={cx} cy={cy} r={size} fill={fill} stroke={stroke} strokeWidth={2} />
      );
  }
}

const TimelineCanvas = forwardRef<HTMLDivElement, Props>(
  ({ points, style, title, width = 900, height = 500 }, ref) => {
    const axisY = height * AXIS_Y_RATIO;
    const usableWidth = width - PADDING_X * 2;
    const textColor = getTextColor(style.backgroundColor);
    const mutedColor = textColor === "#1e293b" ? "#64748b" : "#94a3b8";

    const spacing =
      points.length > 1 ? usableWidth / (points.length - 1) : usableWidth / 2;

    const getDashArray = () => {
      switch (style.connectorStyle) {
        case "dashed":
          return "12 6";
        case "dotted":
          return "4 4";
        default:
          return "none";
      }
    };

    return (
      <div
        ref={ref}
        style={{
          width,
          height,
          backgroundColor: style.backgroundColor,
          fontFamily: style.fontFamily,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Title */}
          <text
            x={width / 2}
            y={PADDING_TOP / 2 + 10}
            textAnchor="middle"
            fill={textColor}
            fontSize={24}
            fontWeight="700"
            fontFamily={style.fontFamily}
          >
            {title}
          </text>

          {/* Axis line */}
          <line
            x1={PADDING_X - 20}
            y1={axisY}
            x2={width - PADDING_X + 20}
            y2={axisY}
            stroke={style.axisColor}
            strokeWidth={3}
            strokeDasharray={getDashArray()}
            strokeLinecap="round"
          />

          {/* Axis end caps */}
          <circle
            cx={PADDING_X - 20}
            cy={axisY}
            r={5}
            fill={style.axisColor}
          />
          <circle
            cx={width - PADDING_X + 20}
            cy={axisY}
            r={5}
            fill={style.axisColor}
          />

          {/* Points */}
          {points.map((point, i) => {
            const cx =
              points.length === 1
                ? width / 2
                : PADDING_X + i * spacing;
            const isAbove = i % 2 === 0;
            const pointColor =
              point.color || style.palette[i % style.palette.length];
            const connectorLen = 60 + (point.value ?? 0) * 5;
            const connectorEnd = isAbove
              ? axisY - connectorLen
              : axisY + connectorLen;
            const hasIcon = !!point.icon;
            const iconSpace = hasIcon ? 24 : 0;

            // Stack elements outward from the connector endpoint.
            // "Above" stacks upward (decreasing Y), "below" stacks downward (increasing Y).
            const dir = isAbove ? -1 : 1;
            const iconY = connectorEnd + dir * 14;
            const dateY = connectorEnd + dir * (10 + iconSpace);
            const labelY = dateY + dir * (point.date ? 17 : 0);
            const descY = labelY + dir * (point.description ? 16 : 0);

            return (
              <g key={point.id}>
                {/* Connector line */}
                <line
                  x1={cx}
                  y1={axisY}
                  x2={cx}
                  y2={connectorEnd}
                  stroke={pointColor}
                  strokeWidth={2}
                  strokeDasharray={getDashArray()}
                  opacity={0.6}
                />

                {/* Point shape on axis */}
                {renderPointShape(
                  style.pointShape,
                  cx,
                  axisY,
                  10,
                  pointColor,
                  style.backgroundColor
                )}

                {/* Endpoint dot */}
                <circle
                  cx={cx}
                  cy={connectorEnd}
                  r={4}
                  fill={pointColor}
                />

                {/* Icon / emoji */}
                {hasIcon && (
                  <text
                    x={cx}
                    y={iconY}
                    textAnchor="middle"
                    fontSize={18}
                    dominantBaseline="central"
                  >
                    {point.icon}
                  </text>
                )}

                {/* Date */}
                {point.date && (
                  <text
                    x={cx}
                    y={dateY}
                    textAnchor="middle"
                    fill={mutedColor}
                    fontSize={11}
                    fontFamily={style.fontFamily}
                    dominantBaseline="central"
                  >
                    {point.date}
                  </text>
                )}

                {/* Label */}
                <text
                  x={cx}
                  y={labelY}
                  textAnchor="middle"
                  fill={textColor}
                  fontSize={14}
                  fontWeight="600"
                  fontFamily={style.fontFamily}
                  dominantBaseline="central"
                >
                  {point.label}
                </text>

                {/* Description */}
                {point.description && (
                  <text
                    x={cx}
                    y={descY}
                    textAnchor="middle"
                    fill={mutedColor}
                    fontSize={10}
                    fontFamily={style.fontFamily}
                    opacity={0.8}
                    dominantBaseline="central"
                  >
                    {point.description.length > 30
                      ? point.description.slice(0, 30) + "..."
                      : point.description}
                  </text>
                )}
              </g>
            );
          })}

          {/* Logo */}
          {style.logo && (
            <image
              href={style.logo}
              x={width - PADDING_X - 20}
              y={10}
              width={60}
              height={60}
              preserveAspectRatio="xMidYMid meet"
            />
          )}

          {/* Empty state */}
          {points.length === 0 && (
            <text
              x={width / 2}
              y={axisY + 8}
              textAnchor="middle"
              fill={mutedColor}
              fontSize={16}
              fontFamily={style.fontFamily}
            >
              Add events to build your timeline
            </text>
          )}
        </svg>
      </div>
    );
  }
);

TimelineCanvas.displayName = "TimelineCanvas";

export default TimelineCanvas;
