import React, { useRef, useState, useEffect, useCallback } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  LayoutGrid,
  SlidersHorizontal,
  Play,
  Pause,
} from "lucide-react";
import WorkPreview from "@/components/WorkPreview";
import { cn } from "@/lib/utils";

export interface WorkProject {
  name: string;
  type: string;
  description: string;
  tags: string[];
  accent: string;
  link: string;
  image?: string;
}

interface WorkCrawlerProps {
  projects: WorkProject[];
}

export default function WorkCrawler({ projects }: WorkCrawlerProps) {
  const [viewMode, setViewMode] = useState<"crawler" | "grid">("crawler");
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  const scrollRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const hasMovedRef = useRef(false);
  const isVisibleRef = useRef(true);

  // Intersection observer to pause auto-scroll when offscreen
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [viewMode]);

  // Update scroll bounds and progress bar
  const updateScrollState = useCallback(() => {
    const container = scrollRef.current;
    if (!container) return;
    const { scrollLeft, scrollWidth, clientWidth } = container;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    const max = scrollWidth - clientWidth;
    setScrollProgress(max > 0 ? (scrollLeft / max) * 100 : 0);
  }, []);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    updateScrollState();
    const handleScroll = () => updateScrollState();
    container.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      container.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState, viewMode]);

  // Gentle auto-scrolling crawler loop
  useEffect(() => {
    if (viewMode !== "crawler" || !isAutoScrolling) return;
    const container = scrollRef.current;
    if (!container) return;

    let animId: number;
    let lastTime: number | null = null;
    const SPEED_PX_PER_SEC = 40;

    const step = (time: number) => {
      animId = requestAnimationFrame(step);
      if (!isVisibleRef.current) {
        lastTime = null;
        return;
      }
      if (lastTime === null) {
        lastTime = time;
        return;
      }
      const dt = Math.min(0.05, (time - lastTime) / 1000);
      lastTime = time;

      if (!isHovered && !isDraggingRef.current && container) {
        const maxScroll = container.scrollWidth - container.clientWidth;
        if (maxScroll > 0) {
          if (container.scrollLeft >= maxScroll - 2) {
            container.scrollTo({ left: 0, behavior: "smooth" });
          } else {
            container.scrollLeft += SPEED_PX_PER_SEC * dt;
          }
        }
      }
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [isAutoScrolling, isHovered, viewMode]);

  // Mouse drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (viewMode !== "crawler") return;
    const container = scrollRef.current;
    if (!container) return;
    isDraggingRef.current = true;
    hasMovedRef.current = false;
    startXRef.current = e.pageX - container.offsetLeft;
    scrollLeftRef.current = container.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current) return;
    const container = scrollRef.current;
    if (!container) return;
    const x = e.pageX - container.offsetLeft;
    const walk = (x - startXRef.current) * 1.4;
    if (Math.abs(walk) > 5) {
      hasMovedRef.current = true;
    }
    container.scrollLeft = scrollLeftRef.current - walk;
  };

  const handleMouseUpOrLeave = () => {
    isDraggingRef.current = false;
  };

  const scrollByAmount = (amount: number) => {
    const container = scrollRef.current;
    if (!container) return;
    container.scrollBy({ left: amount, behavior: "smooth" });
  };

  const renderCard = (item: WorkProject, index: number, isGrid = false) => {
    return (
      <article
        key={item.name}
        className={cn(
          "group overflow-hidden rounded-xl border border-border bg-white shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex flex-col",
          isGrid
            ? "w-full"
            : "w-[300px] sm:w-[350px] md:w-[390px] shrink-0 select-none"
        )}
      >
        <a
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => {
            if (hasMovedRef.current) {
              e.preventDefault();
            }
          }}
          className="block focus:outline-none"
        >
          <WorkPreview
            name={item.name}
            index={index}
            accent={item.accent}
            link={item.link}
            image={item.image}
          />
        </a>
        <div className="p-6 flex flex-col flex-1">
          <div className="flex items-center justify-between gap-3">
            <p className="font-mono text-[10px] font-semibold uppercase text-emerald-700">
              {item.type}
            </p>
            {item.link ? (
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  if (hasMovedRef.current) {
                    e.preventDefault();
                  }
                }}
                className="flex items-center gap-1 rounded border border-emerald-500/30 bg-emerald-50 px-2 py-1 font-mono text-[9px] uppercase text-emerald-800 transition-colors hover:bg-emerald-100"
              >
                Live Project <ExternalLink size={10} />
              </a>
            ) : (
              <span className="rounded border border-border bg-slate-50 px-2 py-1 font-mono text-[9px] uppercase text-muted-foreground">
                Case Study
              </span>
            )}
          </div>
          <p className="mt-4 text-sm leading-6 text-muted-foreground line-clamp-3 flex-1">
            {item.description}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-border bg-slate-50 px-2.5 py-1 text-[10px] font-medium text-slate-600"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="w-full">
      {/* Crawler & Controls Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
            {projects.length} Featured Projects
          </span>
          <span className="text-slate-300">•</span>
          <span className="text-xs text-muted-foreground">
            {viewMode === "crawler" ? "Slide or drag horizontally to view all" : "Grid layout"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* View mode toggle */}
          <div className="flex items-center rounded-lg border border-border bg-white p-0.5 shadow-sm">
            <button
              type="button"
              onClick={() => setViewMode("crawler")}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer",
                viewMode === "crawler"
                  ? "bg-emerald-50 text-emerald-700 font-semibold shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              )}
              title="Horizontal Crawler View"
            >
              <SlidersHorizontal size={13} />
              <span className="hidden sm:inline">Slider</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer",
                viewMode === "grid"
                  ? "bg-emerald-50 text-emerald-700 font-semibold shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              )}
              title="Grid View"
            >
              <LayoutGrid size={13} />
              <span className="hidden sm:inline">Grid</span>
            </button>
          </div>

          {/* Crawler action controls */}
          {viewMode === "crawler" && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsAutoScrolling(!isAutoScrolling)}
                className="grid h-8 w-8 place-items-center rounded-lg border border-border bg-white text-slate-600 transition-colors hover:border-emerald-500/40 hover:bg-emerald-50 hover:text-emerald-700 shadow-sm cursor-pointer"
                aria-label={isAutoScrolling ? "Pause auto-slide" : "Start auto-slide"}
                title={isAutoScrolling ? "Pause auto-crawl" : "Resume auto-crawl"}
              >
                {isAutoScrolling ? <Pause size={13} /> : <Play size={13} />}
              </button>
              <button
                type="button"
                onClick={() => scrollByAmount(-400)}
                disabled={!canScrollLeft}
                className={cn(
                  "grid h-8 w-8 place-items-center rounded-lg border border-border bg-white transition-colors shadow-sm",
                  canScrollLeft
                    ? "text-slate-700 hover:border-emerald-500/40 hover:bg-emerald-50 hover:text-emerald-700 cursor-pointer"
                    : "text-slate-300 opacity-40 cursor-not-allowed"
                )}
                aria-label="Previous project"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => scrollByAmount(400)}
                disabled={!canScrollRight}
                className={cn(
                  "grid h-8 w-8 place-items-center rounded-lg border border-border bg-white transition-colors shadow-sm",
                  canScrollRight
                    ? "text-slate-700 hover:border-emerald-500/40 hover:bg-emerald-50 hover:text-emerald-700 cursor-pointer"
                    : "text-slate-300 opacity-40 cursor-not-allowed"
                )}
                aria-label="Next project"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>

      {viewMode === "crawler" ? (
        <div className="relative w-full">
          {/* Subtle gradient edge masks on left & right */}
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-6 md:w-16 bg-gradient-to-r from-background-alt via-background-alt/60 to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-6 md:w-16 bg-gradient-to-l from-background-alt via-background-alt/60 to-transparent z-10" />

          {/* Draggable & Scrollable Horizontal Crawler Track */}
          <div
            ref={scrollRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUpOrLeave}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => {
              setIsHovered(false);
              handleMouseUpOrLeave();
            }}
            className="flex gap-5 overflow-x-auto py-2 px-1 scrollbar-none cursor-grab active:cursor-grabbing select-none scroll-smooth"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {projects.map((project, index) => renderCard(project, index, false))}
          </div>

          {/* Progress Indicator Track */}
          <div className="mt-5 flex items-center justify-between gap-4">
            <div className="relative h-1 flex-1 rounded-full bg-slate-200/80 overflow-hidden">
              <div
                className="absolute left-0 top-0 bottom-0 rounded-full bg-emerald-600 transition-all duration-150"
                style={{ width: `${Math.max(10, scrollProgress)}%` }}
              />
            </div>
            <span className="font-mono text-[11px] text-muted-foreground whitespace-nowrap hidden sm:inline">
              Scroll or drag to view all {projects.length} projects
            </span>
          </div>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => renderCard(project, index, true))}
        </div>
      )}
    </div>
  );
}
