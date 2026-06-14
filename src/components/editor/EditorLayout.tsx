"use client";

import { useRef, useEffect, useCallback, useState } from "react";
import { useTimelineStore } from "@/lib/store";
import { saveTimeline } from "@/lib/storage";
import TimelineCanvas from "@/components/timeline/TimelineCanvas";
import PointEditor from "./PointEditor";
import StylePanel from "./StylePanel";
import ExportPanel from "./ExportPanel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  List,
  Paintbrush,
  Download,
  Undo2,
  Redo2,
  Home,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import SavedTimelinesDialog from "./SavedTimelinesDialog";

export default function EditorLayout() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const { timeline, setTitle, undo, redo, canUndo, canRedo } =
    useTimelineStore();
  const [canvasSize, setCanvasSize] = useState({ width: 900, height: 500 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      saveTimeline(timeline);
    }, 500);
    return () => clearTimeout(timer);
  }, [timeline]);

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width > 0 && height > 0) {
          setCanvasSize({
            width: Math.max(600, Math.floor(width - 48)),
            height: Math.max(350, Math.floor(height - 48)),
          });
        }
      }
    });
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "z") {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "y") {
        e.preventDefault();
        redo();
      }
    },
    [undo, redo]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div className="flex flex-col h-screen bg-muted/30">
      {/* Top bar */}
      <header className="flex items-center gap-3 px-4 h-14 border-b glass flex-shrink-0 z-20">
        <Link
          href="/"
          className="text-muted-foreground hover:text-foreground transition-colors"
          title="Back to home"
        >
          <Home className="w-4.5 h-4.5" />
        </Link>

        <div className="w-px h-6 bg-border/60" />

        <div className="flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-bold font-heading tracking-tight hidden sm:inline">
            fun<span className="text-gradient">line</span>
          </span>
        </div>

        <div className="w-px h-6 bg-border/60" />

        <Input
          value={timeline.title}
          onChange={(e) => setTitle(e.target.value)}
          className="h-8 max-w-xs text-sm font-semibold border-transparent bg-transparent hover:bg-accent/50 focus:bg-background focus:border-border transition-colors rounded-lg"
          placeholder="Timeline title"
        />

        <div className="flex-1" />

        <SavedTimelinesDialog />

        <div className="w-px h-6 bg-border/60" />

        <div className="flex items-center gap-0.5">
          <Button
            variant="ghost"
            size="icon"
            onClick={undo}
            disabled={!canUndo()}
            className="w-8 h-8 rounded-lg hover:bg-accent transition-colors"
            title="Undo (Ctrl+Z)"
          >
            <Undo2 className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={redo}
            disabled={!canRedo()}
            className="w-8 h-8 rounded-lg hover:bg-accent transition-colors"
            title="Redo (Ctrl+Y)"
          >
            <Redo2 className="w-4 h-4" />
          </Button>
        </div>
      </header>

      {/* Main content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-80 border-r bg-background/80 backdrop-blur-sm flex-shrink-0 flex flex-col overflow-hidden">
          <Tabs defaultValue="points" className="flex flex-col flex-1 overflow-hidden">
            <TabsList className="mx-3 mt-3 grid grid-cols-3 bg-muted/60 p-1 rounded-xl">
              <TabsTrigger
                value="points"
                className="gap-1.5 text-xs rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all"
              >
                <List className="w-3.5 h-3.5" />
                Events
              </TabsTrigger>
              <TabsTrigger
                value="style"
                className="gap-1.5 text-xs rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all"
              >
                <Paintbrush className="w-3.5 h-3.5" />
                Style
              </TabsTrigger>
              <TabsTrigger
                value="export"
                className="gap-1.5 text-xs rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                Export
              </TabsTrigger>
            </TabsList>

            <TabsContent value="points" className="flex-1 overflow-hidden px-3 pb-3 mt-1 animate-scale-in">
              <PointEditor />
            </TabsContent>
            <TabsContent value="style" className="flex-1 overflow-hidden px-3 pb-3 mt-1 animate-scale-in">
              <StylePanel />
            </TabsContent>
            <TabsContent value="export" className="flex-1 overflow-hidden px-3 pb-3 mt-1 animate-scale-in">
              <ExportPanel canvasRef={canvasRef} />
            </TabsContent>
          </Tabs>
        </aside>

        {/* Canvas area */}
        <main
          ref={containerRef}
          className="flex-1 overflow-auto flex items-center justify-center p-6 checkerboard"
        >
          <div className="shadow-2xl rounded-xl overflow-hidden ring-1 ring-black/5 transition-shadow duration-300 hover:shadow-3xl">
            <TimelineCanvas
              ref={canvasRef}
              points={timeline.points}
              style={timeline.style}
              title={timeline.title}
              width={canvasSize.width}
              height={canvasSize.height}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
