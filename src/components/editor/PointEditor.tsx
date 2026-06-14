"use client";

import { useState } from "react";
import { useTimelineStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Plus,
  Trash2,
  GripVertical,
  ChevronDown,
  ChevronUp,
  Sparkles,
} from "lucide-react";
import DatePicker from "./DatePicker";
import EmojiPicker from "./EmojiPicker";

export default function PointEditor() {
  const { timeline, addPoint, updatePoint, removePoint, reorderPoints } =
    useTimelineStore();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-3 h-full">
      <Button
        onClick={() => addPoint()}
        className="w-full gap-2 bg-gradient-primary animate-gradient-x bg-[length:200%_200%] hover:scale-[1.02] active:scale-[0.98] transition-transform duration-200 rounded-xl font-semibold shadow-md"
        size="sm"
      >
        <Plus className="w-4 h-4" />
        Add Event
      </Button>

      <ScrollArea className="flex-1 -mx-1 px-1">
        <div className="flex flex-col gap-2 pb-2">
          {timeline.points.map((point, index) => {
            const isExpanded = expandedId === point.id;
            const palette = timeline.style.palette;
            const dotColor = point.color || palette[index % palette.length];

            return (
              <div
                key={point.id}
                className={`border rounded-xl bg-card text-card-foreground transition-all duration-200 animate-scale-in ${
                  isExpanded ? "shadow-md border-primary/20 ring-1 ring-primary/10" : "hover:shadow-sm"
                }`}
              >
                <div className="flex items-center gap-2 px-3 py-2.5">
                  <div className="flex flex-col gap-0.5">
                    {index > 0 && (
                      <button
                        onClick={() => reorderPoints(index, index - 1)}
                        className="text-muted-foreground hover:text-primary p-0.5 transition-colors"
                        aria-label="Move up"
                      >
                        <ChevronUp className="w-3 h-3" />
                      </button>
                    )}
                    {index < timeline.points.length - 1 && (
                      <button
                        onClick={() => reorderPoints(index, index + 1)}
                        className="text-muted-foreground hover:text-primary p-0.5 transition-colors"
                        aria-label="Move down"
                      >
                        <ChevronDown className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                  <GripVertical className="w-4 h-4 text-muted-foreground/40 flex-shrink-0" />
                  <div
                    className="w-3.5 h-3.5 rounded-full flex-shrink-0 ring-2 ring-background shadow-sm"
                    style={{ backgroundColor: dotColor }}
                  />
                  <button
                    className="flex-1 text-left text-sm font-medium truncate hover:text-primary transition-colors"
                    onClick={() =>
                      setExpandedId(isExpanded ? null : point.id)
                    }
                  >
                    {point.label || "Untitled"}
                    {point.icon && <span className="ml-1.5">{point.icon}</span>}
                  </button>
                  <button
                    onClick={() => removePoint(point.id)}
                    className="text-muted-foreground/50 hover:text-destructive p-1 transition-colors"
                    aria-label="Delete event"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div
                  className="overflow-hidden transition-all duration-300 ease-out"
                  style={{
                    maxHeight: isExpanded ? 400 : 0,
                    opacity: isExpanded ? 1 : 0,
                  }}
                >
                  <div className="px-3 pb-3 flex flex-col gap-2.5 border-t border-border/50 pt-3">
                    <div>
                      <Label className="text-xs font-medium text-muted-foreground">Label</Label>
                      <Input
                        value={point.label}
                        onChange={(e) =>
                          updatePoint(point.id, { label: e.target.value })
                        }
                        className="h-8 text-sm rounded-lg mt-1"
                        placeholder="Event name"
                      />
                    </div>
                    <div>
                      <Label className="text-xs font-medium text-muted-foreground">Date</Label>
                      <DatePicker
                        value={point.date}
                        onChange={(date) =>
                          updatePoint(point.id, { date })
                        }
                      />
                    </div>
                    <div>
                      <Label className="text-xs font-medium text-muted-foreground">Description</Label>
                      <Input
                        value={point.description ?? ""}
                        onChange={(e) =>
                          updatePoint(point.id, {
                            description: e.target.value,
                          })
                        }
                        className="h-8 text-sm rounded-lg mt-1"
                        placeholder="Brief description"
                      />
                    </div>
                    <div className="flex gap-2">
                      <div className="flex-1">
                        <Label className="text-xs font-medium text-muted-foreground">Emoji</Label>
                        <EmojiPicker
                          value={point.icon ?? ""}
                          onChange={(icon) =>
                            updatePoint(point.id, { icon })
                          }
                        />
                      </div>
                      <div>
                        <Label className="text-xs font-medium text-muted-foreground">Color</Label>
                        <label className="relative mt-1 block h-8 w-8 cursor-pointer rounded-full border-2 border-border shadow-sm transition-all hover:scale-110 hover:shadow-md active:scale-95"
                          style={{
                            backgroundColor:
                              point.color || palette[index % palette.length],
                          }}
                        >
                          <input
                            type="color"
                            value={
                              point.color || palette[index % palette.length]
                            }
                            onChange={(e) =>
                              updatePoint(point.id, { color: e.target.value })
                            }
                            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {timeline.points.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <p className="text-sm font-medium text-muted-foreground mb-1">
                No events yet
              </p>
              <p className="text-xs text-muted-foreground/70">
                Click &quot;Add Event&quot; to start building
              </p>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
