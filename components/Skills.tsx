"use client";
import { useEffect, useRef } from "react";
import { portfolioData } from "@/lib/data";

const ACCENT_MAP = {
  green: {
    label: "var(--green)",
    tag: "rgba(0,255,136,0.06)",
    tagBorder: "rgba(0,255,136,0.2)",
    tagText: "var(--green-dim)",
    tagHover: "rgba(0,255,136,0.12)",
  },
  cyan: {
    label: "var(--cyan)",
    tag: "rgba(0,229,255,0.06)",
    tagBorder: "rgba(0,229,255,0.2)",
    tagText: "var(--cyan-dim)",
    tagHover: "rgba(0,229,255,0.12)",
  },
  amber: {
    label: "var(--amber)",
    tag: "rgba(255,179,0,0.06)",
    tagBorder: "rgba(255,179,0,0.2)",
    tagText: "var(--amber-dim)",
    tagHover: "rgba(255,179,0,0.12)",
  },
};

export default function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );
    const els = sectionRef.current?.querySelectorAll(".reveal");
    els?.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="skills" className="py-28 px-6 max-w-[1100px] mx-auto" ref={sectionRef}>
      {/* Header */}
      <div className="flex items-center gap-3 mb-14 reveal">
        <span className="text-[11px] tracking-[2px]" style={{ color: "var(--amber)" }}>
          01 //
        </span>
        <h2
          className="font-display text-[36px] tracking-[4px]"
          style={{ color: "var(--green)", textShadow: "0 0 30px rgba(0,255,136,0.3)" }}
        >
          TECH STACK
        </h2>
        <div
          className="flex-1 h-px ml-2"
          style={{ background: "linear-gradient(90deg, var(--border-bright), transparent)" }}
        />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {portfolioData.skills.map((skill, i) => {
          const accent = ACCENT_MAP[skill.accent];
          return (
            <div
              key={i}
              className="reveal group relative border border-border p-5 overflow-hidden transition-all duration-200 hover:border-border-bright"
              style={{
                background: "var(--bg1)",
                transitionDelay: `${i * 60}ms`,
              }}
            >
              {/* Left accent bar */}
              <div
                className="absolute left-0 top-0 bottom-0 w-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                style={{ background: accent.label }}
              />

              <div
                className="text-[10px] tracking-[3px] mb-4 font-mono"
                style={{ color: accent.label }}
              >
                // {skill.category}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] px-2 py-1 border font-mono cursor-default transition-all duration-150 hover:brightness-150"
                    style={{
                      background: accent.tag,
                      borderColor: accent.tagBorder,
                      color: accent.tagText,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
