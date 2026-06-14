"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { EXPORT_SIZES, ExportSize } from "@/lib/types";
import { exportToPng, exportToPdf } from "@/lib/export";
import { Download, FileImage, FileText, Loader2, Check, Monitor, Square, FileDown } from "lucide-react";

type Props = {
  canvasRef: React.RefObject<HTMLDivElement | null>;
};

const SIZE_ICONS: Record<string, React.ReactNode> = {
  presentation: <Monitor className="w-4 h-4" />,
  social: <Square className="w-4 h-4" />,
  a4: <FileDown className="w-4 h-4" />,
  letter: <FileDown className="w-4 h-4" />,
};

export default function ExportPanel({ canvasRef }: Props) {
  const [selectedSize, setSelectedSize] = useState<ExportSize>(EXPORT_SIZES[0]);
  const [exporting, setExporting] = useState<"png" | "pdf" | null>(null);
  const [lastExported, setLastExported] = useState<"png" | "pdf" | null>(null);

  const handleExport = async (format: "png" | "pdf") => {
    if (!canvasRef.current) return;
    setExporting(format);
    setLastExported(null);
    try {
      if (format === "png") {
        await exportToPng(canvasRef.current, selectedSize);
      } else {
        await exportToPdf(canvasRef.current, selectedSize);
      }
      setLastExported(format);
      setTimeout(() => setLastExported(null), 3000);
    } catch (err) {
      console.error("Export failed:", err);
    } finally {
      setExporting(null);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Size selector */}
      <div>
        <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2.5 block">
          Export Size
        </Label>
        <div className="flex flex-col gap-2">
          {EXPORT_SIZES.map((size) => {
            const isActive = selectedSize.id === size.id;
            return (
              <button
                key={size.id}
                onClick={() => setSelectedSize(size)}
                className={`flex items-center gap-3 text-left p-3 rounded-xl border text-sm transition-all duration-200 ${
                  isActive
                    ? "border-primary/30 bg-primary/5 shadow-sm ring-1 ring-primary/10"
                    : "border-border hover:bg-accent hover:border-border/80"
                }`}
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${isActive ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"} transition-colors`}>
                  {SIZE_ICONS[size.id]}
                </div>
                <div className="flex-1">
                  <div className="font-semibold">{size.label}</div>
                  <div className="text-xs text-muted-foreground">
                    {size.width} &times; {size.height}px
                  </div>
                </div>
                {isActive && (
                  <Check className="w-4 h-4 text-primary flex-shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Export buttons */}
      <div className="flex flex-col gap-2.5">
        <Button
          onClick={() => handleExport("png")}
          disabled={exporting !== null}
          className="w-full gap-2 h-11 bg-gradient-primary animate-gradient-x bg-[length:200%_200%] hover:scale-[1.02] active:scale-[0.98] transition-transform duration-200 rounded-xl font-semibold shadow-md"
        >
          {exporting === "png" ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : lastExported === "png" ? (
            <Check className="w-4 h-4" />
          ) : (
            <FileImage className="w-4 h-4" />
          )}
          {lastExported === "png" ? "Downloaded!" : "Export as PNG"}
        </Button>
        <Button
          onClick={() => handleExport("pdf")}
          disabled={exporting !== null}
          variant="outline"
          className="w-full gap-2 h-11 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 rounded-xl font-semibold hover:border-primary/30 hover:bg-primary/5"
        >
          {exporting === "pdf" ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : lastExported === "pdf" ? (
            <Check className="w-4 h-4 text-primary" />
          ) : (
            <FileText className="w-4 h-4" />
          )}
          {lastExported === "pdf" ? "Downloaded!" : "Export as PDF"}
        </Button>
      </div>

      <div className="flex items-center gap-2 p-3 rounded-xl bg-muted/50 border border-border/50">
        <Download className="w-4 h-4 text-muted-foreground flex-shrink-0" />
        <p className="text-xs text-muted-foreground leading-relaxed">
          Exports at <span className="font-semibold text-foreground/70">2x resolution</span> for crisp, high-quality output perfect for presentations and print.
        </p>
      </div>
    </div>
  );
}
