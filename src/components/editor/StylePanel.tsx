"use client";

import { useTimelineStore } from "@/lib/store";
import { StyleMode } from "@/lib/types";
import { getTemplatesByMode } from "@/lib/templates";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Briefcase, GraduationCap, Sparkles, Upload, X, Check } from "lucide-react";
import { useCallback } from "react";

const MODES: { id: StyleMode; label: string; icon: React.ReactNode; gradient: string }[] = [
  {
    id: "professional",
    label: "Pro",
    icon: <Briefcase className="w-4 h-4" />,
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    id: "educational",
    label: "Edu",
    icon: <GraduationCap className="w-4 h-4" />,
    gradient: "from-violet-500 to-purple-600",
  },
  {
    id: "fun",
    label: "Fun",
    icon: <Sparkles className="w-4 h-4" />,
    gradient: "from-pink-500 to-rose-600",
  },
];

export default function StylePanel() {
  const { timeline, setMode, setTemplate, setStyle } = useTimelineStore();
  const { style } = timeline;
  const templates = getTemplatesByMode(style.mode);

  const handleLogoUpload = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        setStyle({ logo: reader.result as string });
      };
      reader.readAsDataURL(file);
    },
    [setStyle]
  );

  return (
    <ScrollArea className="h-full -mx-1 px-1">
      <div className="flex flex-col gap-5 pb-4">
        {/* Mode selector */}
        <div>
          <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2.5 block">
            Mode
          </Label>
          <div className="grid grid-cols-3 gap-2">
            {MODES.map((mode) => {
              const isActive = style.mode === mode.id;
              return (
                <button
                  key={mode.id}
                  onClick={() => setMode(mode.id)}
                  className={`relative flex flex-col items-center gap-1.5 p-3 rounded-xl border text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? "border-primary/30 bg-primary/5 text-primary shadow-sm scale-[1.02]"
                      : "border-border hover:bg-accent hover:border-border/80 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white bg-gradient-to-br ${mode.gradient} ${isActive ? "shadow-md" : "opacity-70"} transition-all`}>
                    {mode.icon}
                  </div>
                  {mode.label}
                  {isActive && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full flex items-center justify-center shadow-sm">
                      <Check className="w-2.5 h-2.5 text-primary-foreground" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Template picker */}
        <div>
          <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2.5 block">
            Template
          </Label>
          <div className="flex flex-col gap-2">
            {templates.map((t) => {
              const isActive = style.template === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setTemplate(t.id)}
                  className={`flex items-center gap-3 p-3 rounded-xl border text-sm transition-all duration-200 ${
                    isActive
                      ? "border-primary/30 bg-primary/5 shadow-sm ring-1 ring-primary/10"
                      : "border-border hover:bg-accent hover:border-border/80"
                  }`}
                >
                  {/* Mini preview swatch */}
                  <div
                    className="w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center relative overflow-hidden shadow-inner"
                    style={{ backgroundColor: t.backgroundColor }}
                  >
                    <div className="flex gap-px">
                      {t.palette.slice(0, 3).map((c, i) => (
                        <div
                          key={i}
                          className="w-2 h-5 rounded-full"
                          style={{ backgroundColor: c }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-semibold">{t.name}</div>
                    <div className="flex gap-0.5 mt-1">
                      {t.palette.map((c, i) => (
                        <div
                          key={i}
                          className="w-3 h-3 rounded-full ring-1 ring-black/5"
                          style={{ backgroundColor: c }}
                        />
                      ))}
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

        {/* Colors */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">
              Accent
            </Label>
            <div className="flex items-center gap-2.5 p-2 rounded-xl border bg-card">
              <label
                className="relative block h-8 w-8 flex-shrink-0 cursor-pointer rounded-full border-2 border-border shadow-sm transition-all hover:scale-110 hover:shadow-md active:scale-95"
                style={{ backgroundColor: style.accentColor }}
              >
                <input
                  type="color"
                  value={style.accentColor}
                  onChange={(e) => setStyle({ accentColor: e.target.value })}
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                />
              </label>
              <span className="text-[10px] text-muted-foreground font-mono">
                {style.accentColor}
              </span>
            </div>
          </div>
          <div>
            <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">
              Background
            </Label>
            <div className="flex items-center gap-2.5 p-2 rounded-xl border bg-card">
              <label
                className="relative block h-8 w-8 flex-shrink-0 cursor-pointer rounded-full border-2 border-border shadow-sm transition-all hover:scale-110 hover:shadow-md active:scale-95"
                style={{ backgroundColor: style.backgroundColor }}
              >
                <input
                  type="color"
                  value={style.backgroundColor}
                  onChange={(e) => setStyle({ backgroundColor: e.target.value })}
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                />
              </label>
              <span className="text-[10px] text-muted-foreground font-mono">
                {style.backgroundColor}
              </span>
            </div>
          </div>
        </div>

        {/* Logo upload */}
        <div>
          <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">
            Logo
          </Label>
          {style.logo ? (
            <div className="flex items-center gap-3 p-2 rounded-xl border bg-card">
              <img
                src={style.logo}
                alt="Logo"
                className="w-10 h-10 object-contain rounded-lg border"
              />
              <span className="text-xs text-muted-foreground flex-1">Logo uploaded</span>
              <button
                onClick={() => setStyle({ logo: undefined })}
                className="text-muted-foreground hover:text-destructive p-1 transition-colors"
                aria-label="Remove logo"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <label className="flex items-center gap-2 p-3 rounded-xl border-2 border-dashed border-border/60 cursor-pointer hover:bg-accent hover:border-primary/30 transition-all duration-200 text-sm text-muted-foreground group">
              <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <Upload className="w-4 h-4 group-hover:text-primary transition-colors" />
              </div>
              <div>
                <div className="font-medium text-foreground/80">Upload logo</div>
                <div className="text-xs">PNG, SVG, or JPG</div>
              </div>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleLogoUpload}
              />
            </label>
          )}
        </div>
      </div>
    </ScrollArea>
  );
}
