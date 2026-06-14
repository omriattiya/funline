"use client";

import Hero from "@/components/landing/Hero";
import Examples from "@/components/landing/Examples";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Background mesh gradient */}
      <div className="fixed inset-0 bg-gradient-mesh pointer-events-none -z-10" />

      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-border/50">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 h-16">
          <Link href="/" className="flex items-center gap-1">
            <span className="text-2xl font-extrabold tracking-tight font-heading">
              fun<span className="text-gradient">line</span>
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="#examples"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden sm:block"
            >
              Examples
            </Link>
            <Link href="/editor">
              <Button size="sm" className="gap-1.5 rounded-lg bg-gradient-primary animate-gradient-x bg-[length:200%_200%] font-semibold">
                Open Editor
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1">
        <Hero />
        <Examples />

        {/* Bottom CTA */}
        <section className="px-4 pb-24">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-heading mb-4">
              Ready to create?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Jump in and build your first timeline. It takes less than 5 minutes.
            </p>
            <Link href="/editor">
              <Button
                size="lg"
                className="gap-2 text-base px-10 h-13 bg-gradient-primary animate-gradient-x bg-[length:200%_200%] hover:scale-105 active:scale-[0.98] transition-transform duration-200 glow-md rounded-xl font-semibold"
              >
                Start Building
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-muted/30">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between px-6 py-8 gap-4">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold tracking-tight font-heading">
              fun<span className="text-gradient">line</span>
            </span>
            <span className="text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()}
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            Create timelines for free. No sign-up needed.
          </p>
        </div>
      </footer>
    </div>
  );
}
