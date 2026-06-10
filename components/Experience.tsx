"use client";
import { useEffect, useRef } from "react";
import { portfolioData } from "@/lib/data";

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.12 }
    );
    const els = sectionRef.current?.querySelectorAll(".reveal, .tl-item");
    els?.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="experience" className="py-28 px-6 max-w-[1100px] mx-auto" ref={sectionRef}>
      {/* Header */}
      <div className="flex items-center gap-3 mb-14 reveal">
        <span className="text-[11px] tracking-[2px]" style={{ color: "var(--amber)" }}>
          02 //
        </span>
        <h2
          className="font-display text-[36px] tracking-[4px]"
          style={{ color: "var(--green)", textShadow: "0 0 30px rgba(0,255,136,0.3)" }}
        >
          EXPERIENCE
        </h2>
        <div
          className="flex-1 h-px ml-2"
          style={{ background: "linear-gradient(90deg, var(--border-bright), transparent)" }}
        />
      </div>

      {/* Timeline */}
      <div
        className="relative pl-8"
        style={{
          borderLeft: "1px solid",
          borderImageSource: "linear-gradient(180deg, var(--green), var(--cyan), transparent)",
          borderImageSlice: 1,
        }}
      >
        {portfolioData.experience.map((exp, i) => {
          const color = exp.accent === "green" ? "var(--green)" : "var(--cyan)";
          return (
            <div
              key={i}
              className="tl-item relative mb-12 last:mb-0"
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              {/* Dot */}
              <div
                className="absolute -left-[37px] top-1.5 w-3 h-3 border-2"
                style={{
                  borderColor: color,
                  background: "var(--bg)",
                  boxShadow: `0 0 12px ${color}`,
                }}
              />

              <div
                className="text-[10px] tracking-[2px] mb-2 font-mono"
                style={{ color: "var(--amber)" }}
              >
                {exp.period}
              </div>

              <div className="flex items-baseline gap-2 flex-wrap mb-1">
                <h3
                  className="font-ui text-[19px] font-bold tracking-wide"
                  style={{ color }}
                >
                  {exp.title}
                </h3>
                <span
                  className="text-[9px] tracking-[2px] border border-border px-2 py-0.5 font-mono"
                  style={{ color: "var(--text-dim)" }}
                >
                  {exp.type}
                  {exp.active && (
                    <span style={{ color: "var(--green)", marginLeft: 4 }}>● ACTIVE</span>
                  )}
                </span>
              </div>

              <div
                className="text-[12px] mb-4 font-mono"
                style={{ color: "var(--cyan)" }}
              >
                {exp.company} — {exp.location}
              </div>

              <ul className="space-y-1.5">
                {exp.bullets.map((b, j) => (
                  <li
                    key={j}
                    className="text-[12px] pl-4 relative font-mono"
                    style={{ color: "var(--text-dim)" }}
                  >
                    <span
                      className="absolute left-0"
                      style={{ color: "var(--green-dim)" }}
                    >
                      ▸
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
