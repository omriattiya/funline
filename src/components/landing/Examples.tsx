"use client";

import { useRef, useEffect, useState } from "react";
import { exampleTimelines } from "@/lib/examples";
import TimelineCanvas from "@/components/timeline/TimelineCanvas";
import { Briefcase, GraduationCap, Sparkles } from "lucide-react";

const MODE_META: Record<string, { icon: React.ReactNode; gradient: string }> = {
  professional: {
    icon: <Briefcase className="w-3.5 h-3.5" />,
    gradient: "from-blue-500 to-indigo-600",
  },
  educational: {
    icon: <GraduationCap className="w-3.5 h-3.5" />,
    gradient: "from-violet-500 to-purple-600",
  },
  fun: {
    icon: <Sparkles className="w-3.5 h-3.5" />,
    gradient: "from-pink-500 to-rose-500",
  },
};

function RevealCard({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="transition-all duration-700 ease-out"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) scale(1)" : "translateY(40px) scale(0.97)",
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export default function Examples() {
  return (
    <section id="examples" className="px-4 pb-28 pt-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-primary tracking-wide uppercase mb-3 animate-fade-up">
            Showcase
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight font-heading mb-4">
            See what you can{" "}
            <span className="text-gradient">create</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-lg mx-auto leading-relaxed">
            From boardroom presentations to viral memes, Funline adapts to your
            style.
          </p>
        </div>

        <div className="flex flex-col gap-12">
          {exampleTimelines.map((tl, i) => {
            const meta = MODE_META[tl.style.mode];
            return (
              <RevealCard key={tl.id} delay={i * 120}>
                <div className="group relative">
                  {/* Glow behind card */}
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary/20 via-transparent to-pink-500/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />

                  <div className="relative rounded-2xl overflow-hidden border bg-card shadow-lg group-hover:shadow-2xl transition-shadow duration-500">
                    {/* Mode badge */}
                    <div className="absolute top-4 left-4 z-10">
                      <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r ${meta.gradient} text-white text-xs font-semibold shadow-lg`}>
                        {meta.icon}
                        {tl.style.mode.charAt(0).toUpperCase() + tl.style.mode.slice(1)} mode
                      </div>
                    </div>

                    <div className="group-hover:scale-[1.02] transition-transform duration-500 origin-center">
                      <TimelineCanvas
                        points={tl.points}
                        style={tl.style}
                        title={tl.title}
                        width={900}
                        height={400}
                      />
                    </div>
                  </div>
                </div>
              </RevealCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
