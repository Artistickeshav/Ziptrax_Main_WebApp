"use client";

import { useEffect, useRef, useState } from "react";

type Milestone = {
  year: string;
  title: string;
  description: string;
};

export function TimelineCarousel({ milestones }: { milestones: Milestone[] }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const element = containerRef.current;
    if (!element || milestones.length === 0) {
      return;
    }

    let currentIndex = 0;
    let timeoutId: number;

    const cards = Array.from(element.querySelectorAll<HTMLDivElement>("[data-milestone-card]"));

    const scrollToIndex = (index: number) => {
      const card = cards[index];
      if (!card) {
        return;
      }
      element.scrollTo({ left: card.offsetLeft - 24, behavior: "smooth" });
      setActiveIndex(index);
    };

    const scheduleNext = () => {
      timeoutId = window.setTimeout(() => {
        if (!paused) {
          currentIndex = (currentIndex + 1) % cards.length;
          scrollToIndex(currentIndex);
        }
        scheduleNext();
      }, 5500);
    };

    scrollToIndex(0);
    scheduleNext();

    return () => window.clearTimeout(timeoutId);
  }, [milestones, paused]);

  return (
    <div className="relative overflow-hidden rounded-[36px] border border-emerald-100 bg-white p-8 shadow-[0_28px_70px_rgba(148,163,184,0.08)]">
      <div className="absolute inset-x-0 top-1/2 h-px bg-emerald-100/50" />
      <div
        ref={containerRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative flex gap-6 overflow-x-auto scroll-smooth px-6 py-6 snap-x snap-mandatory no-scrollbar"
      >
        {milestones.map((milestone, index) => (
          <article
            key={milestone.year}
            data-milestone-card
            className={`group relative min-w-[24rem] snap-start overflow-hidden rounded-[28px] border border-emerald-100 p-6 shadow-sm transition duration-500 ease-out hover:-translate-y-2 hover:bg-white hover:shadow-[0_25px_60px_rgba(15,118,110,0.16)] ${
              activeIndex === index ? "bg-white shadow-[0_28px_80px_rgba(15,118,110,0.12)]" : "bg-slate-50"
            } animate-fade-in-up`}
          >
            <div className="absolute left-6 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-emerald-600 shadow-lg" />
            <div className="ml-14">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-700">
                {milestone.year}
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-slate-900">{milestone.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{milestone.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
