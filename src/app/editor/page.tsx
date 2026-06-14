"use client";

import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useTimelineStore } from "@/lib/store";
import { getSavedTimelines } from "@/lib/storage";
import { StyleMode } from "@/lib/types";
import EditorLayout from "@/components/editor/EditorLayout";

function EditorInit() {
  const searchParams = useSearchParams();
  const { newTimeline, loadTimeline, timeline } = useTimelineStore();

  useEffect(() => {
    const mode = searchParams.get("mode") as StyleMode | null;
    const loadId = searchParams.get("load");

    if (loadId) {
      const saved = getSavedTimelines().find((t) => t.id === loadId);
      if (saved) {
        loadTimeline(saved);
        return;
      }
    }

    if (mode && ["professional", "educational", "fun"].includes(mode)) {
      if (timeline.points.length === 0) {
        newTimeline(mode);
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}

export default function EditorPage() {
  return (
    <>
      <Suspense>
        <EditorInit />
      </Suspense>
      <EditorLayout />
    </>
  );
}
