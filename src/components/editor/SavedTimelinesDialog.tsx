"use client";

import { useState, useEffect } from "react";
import { useTimelineStore } from "@/lib/store";
import { getSavedTimelines, deleteTimeline } from "@/lib/storage";
import { Timeline } from "@/lib/types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FolderOpen, Trash2, FileText, Plus, Clock } from "lucide-react";

export default function SavedTimelinesDialog() {
  const { loadTimeline, newTimeline, timeline: current } = useTimelineStore();
  const [open, setOpen] = useState(false);
  const [timelines, setTimelines] = useState<Timeline[]>([]);

  useEffect(() => {
    if (open) {
      setTimelines(getSavedTimelines());
    }
  }, [open]);

  const handleLoad = (tl: Timeline) => {
    loadTimeline(tl);
    setOpen(false);
  };

  const handleDelete = (id: string) => {
    deleteTimeline(id);
    setTimelines((prev) => prev.filter((t) => t.id !== id));
  };

  const handleNew = () => {
    newTimeline();
    setOpen(false);
  };

  const formatDate = (ts: number) => {
    return new Date(ts).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            variant="ghost"
            size="sm"
            className="gap-1.5 text-xs rounded-lg hover:bg-accent"
          />
        }
      >
        <FolderOpen className="w-3.5 h-3.5" />
        My Timelines
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading">My Timelines</DialogTitle>
        </DialogHeader>

        <div className="flex justify-end">
          <Button
            size="sm"
            className="gap-1.5 rounded-lg bg-gradient-primary animate-gradient-x bg-[length:200%_200%] font-semibold shadow-sm"
            onClick={handleNew}
          >
            <Plus className="w-3.5 h-3.5" />
            New Timeline
          </Button>
        </div>

        <ScrollArea className="max-h-[400px]">
          <div className="flex flex-col gap-2">
            {timelines.length === 0 && (
              <div className="flex flex-col items-center py-10 text-center">
                <div className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center mb-3">
                  <FileText className="w-6 h-6 text-muted-foreground" />
                </div>
                <p className="text-sm font-medium text-muted-foreground">
                  No saved timelines yet
                </p>
                <p className="text-xs text-muted-foreground/60 mt-1">
                  Start creating one to see it here
                </p>
              </div>
            )}
            {timelines.map((tl) => (
              <div
                key={tl.id}
                className={`group flex items-center gap-3 p-3 rounded-xl border transition-all duration-200 cursor-pointer hover:bg-accent hover:shadow-sm ${
                  current.id === tl.id
                    ? "border-primary/30 bg-primary/5 ring-1 ring-primary/10"
                    : "border-border"
                }`}
                onClick={() => handleLoad(tl)}
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  current.id === tl.id ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                } transition-colors`}>
                  <FileText className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold truncate">{tl.title}</div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                    <Clock className="w-3 h-3" />
                    {tl.points.length} events &middot; {formatDate(tl.updatedAt)}
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(tl.id);
                  }}
                  className="text-muted-foreground/40 hover:text-destructive p-1.5 rounded-lg hover:bg-destructive/10 transition-all opacity-0 group-hover:opacity-100 flex-shrink-0"
                  aria-label="Delete"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
