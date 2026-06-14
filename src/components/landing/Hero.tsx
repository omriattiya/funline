"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Briefcase, GraduationCap, Sparkles, Zap } from "lucide-react";

const MODES = [
  {
    id: "professional",
    label: "Professional",
    description: "Clean, branded timelines for business presentations and reports",
    icon: <Briefcase className="w-6 h-6" />,
    gradient: "from-blue-500 via-blue-600 to-indigo-600",
    glow: "group-hover:shadow-blue-500/25",
    accent: "bg-blue-500/10 text-blue-600",
  },
  {
    id: "educational",
    label: "Educational",
    description: "Engaging visual timelines for lessons and classroom projects",
    icon: <GraduationCap className="w-6 h-6" />,
    gradient: "from-violet-500 via-purple-600 to-fuchsia-600",
    glow: "group-hover:shadow-violet-500/25",
    accent: "bg-violet-500/10 text-violet-600",
  },
  {
    id: "fun",
    label: "Fun & Creative",
    description: "Playful, shareable timelines for memes and personal stories",
    icon: <Sparkles className="w-6 h-6" />,
    gradient: "from-pink-500 via-rose-500 to-orange-500",
    glow: "group-hover:shadow-pink-500/25",
    accent: "bg-pink-500/10 text-pink-600",
  },
];

function FloatingOrb({ className }: { className?: string }) {
  return (
    <div
      className={`absolute rounded-full blur-3xl opacity-30 pointer-events-none ${className}`}
    />
  );
}

export default function Hero() {
  return (
    <section className="relative flex flex-col items-center text-center px-4 pt-28 pb-20 overflow-hidden">
      {/* Floating background orbs */}
      <FloatingOrb className="w-[500px] h-[500px] bg-violet-400 -top-40 -left-40 animate-float" />
      <FloatingOrb className="w-[400px] h-[400px] bg-blue-400 -top-20 right-0 animate-float-delayed" />
      <FloatingOrb className="w-[350px] h-[350px] bg-pink-400 bottom-0 left-1/3 animate-float-slow" />

      {/* Badge */}
      <div className="animate-fade-up relative inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-medium mb-8 glow-sm">
        <Zap className="w-3.5 h-3.5" />
        Create stunning timelines in minutes
        <span className="absolute inset-0 rounded-full animate-glow-ring border border-primary/10" />
      </div>

      {/* Heading */}
      <h1 className="animate-fade-up-1 text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight max-w-4xl leading-[1.1] font-heading">
        Beautiful timelines,{" "}
        <span className="text-gradient">
          made simple
        </span>
      </h1>

      {/* Subheading */}
      <p className="animate-fade-up-2 mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl leading-relaxed">
        Build, customize, and export stunning timelines for presentations,
        lessons, life events, or just for fun.{" "}
        <span className="font-medium text-foreground/80">No sign-up required.</span>
      </p>

      {/* CTA */}
      <div className="animate-fade-up-3 mt-10 flex flex-col sm:flex-row items-center gap-4">
        <Link href="/editor">
          <Button
            size="lg"
            className="gap-2 text-base px-8 h-13 bg-gradient-primary animate-gradient-x bg-[length:200%_200%] hover:scale-105 active:scale-[0.98] transition-transform duration-200 glow-md rounded-xl font-semibold"
          >
            Create Your Timeline
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
        <a
          href="#examples"
          className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4 decoration-border hover:decoration-primary"
        >
          See examples
        </a>
      </div>

      {/* Mode cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-20 max-w-4xl w-full">
        {MODES.map((mode, i) => (
          <Link key={mode.id} href={`/editor?mode=${mode.id}`}>
            <div
              className={`group relative p-6 rounded-2xl border bg-card/80 backdrop-blur-sm hover:shadow-xl ${mode.glow} transition-all duration-300 hover:-translate-y-2 cursor-pointer h-full overflow-hidden`}
              style={{ animationDelay: `${0.3 + i * 0.1}s` }}
            >
              {/* Gradient stripe at top */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${mode.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

              <div
                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${mode.gradient} flex items-center justify-center text-white mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}
              >
                {mode.icon}
              </div>
              <h3 className="text-lg font-bold mb-2 font-heading">{mode.label}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {mode.description}
              </p>
              <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-0 group-hover:translate-x-1">
                Get started <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
