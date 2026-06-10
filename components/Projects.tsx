"use client";
import { useEffect, useRef } from "react";
import { portfolioData } from "@/lib/data";

const ACCENT_COLORS = {
  green: {
    title: "var(--green)",
    titleGlow: "rgba(0,255,136,0.3)",
    tag: "rgba(0,255,136,0.06)",
    tagBorder: "rgba(0,255,136,0.2)",
    tagText: "var(--green-dim)",
    metric: "var(--green)",
    bar: "linear-gradient(90deg, var(--green), var(--cyan))",
  },
  cyan: {
    title: "var(--cyan)",
    titleGlow: "rgba(0,229,255,0.3)",
    tag: "rgba(0,229,255,0.06)",
    tagBorder: "rgba(0,229,255,0.2)",
    tagText: "var(--cyan-dim)",
    metric: "var(--cyan)",
    bar: "linear-gradient(90deg, var(--cyan), var(--green))",
  },
  amber: {
    title: "var(--amber)",
    titleGlow: "rgba(255,179,0,0.3)",
    tag: "rgba(255,179,0,0.06)",
    tagBorder: "rgba(255,179,0,0.2)",
    tagText: "var(--amber-dim)",
    metric: "var(--amber)",
    bar: "linear-gradient(90deg, var(--amber), var(--green))",
  },
};

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.08 },
    );
    sectionRef.current
      ?.querySelectorAll(".reveal")
      .forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="projects"
      className="py-28 px-6 max-w-[1100px] mx-auto"
      ref={sectionRef}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-14 reveal">
        <span
          className="text-[11px] tracking-[2px]"
          style={{ color: "var(--amber)" }}
        >
          03 //
        </span>
        <h2
          className="font-display text-[36px] tracking-[4px]"
          style={{
            color: "var(--green)",
            textShadow: "0 0 30px rgba(0,255,136,0.3)",
          }}
        >
          PROJECTS
        </h2>
        <div
          className="flex-1 h-px ml-2"
          style={{
            background:
              "linear-gradient(90deg, var(--border-bright), transparent)",
          }}
        />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {portfolioData.projects.map((proj, i) => {
          const a = ACCENT_COLORS[proj.accent];
          return (
            <div
              key={proj.id}
              className="reveal group relative border border-border p-6 flex flex-col overflow-hidden
                         transition-all duration-200 hover:-translate-y-1"
              style={{
                background: "var(--bg1)",
                transitionDelay: `${i * 80}ms`,
                boxShadow: "none",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                  "0 12px 40px rgba(0,0,0,0.4), 0 0 30px rgba(0,255,136,0.05)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
              }}
            >
              {/* Bottom accent bar */}
              <div
                className="absolute bottom-0 left-0 right-0 h-[2px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                style={{ background: a.bar }}
              />

              <div
                className="text-[10px] tracking-[2px] mb-3 font-mono"
                style={{ color: "var(--text-dim)" }}
              >
                PROJECT_{proj.id} // {proj.type.toUpperCase()}
              </div>

              <h3
                className="font-ui text-[20px] font-bold mb-3"
                style={{
                  color: a.title,
                  textShadow: `0 0 15px ${a.titleGlow}`,
                }}
              >
                <a
                  href={proj.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {proj.title}
                </a>
              </h3>

              <p
                className="text-[12px] leading-relaxed flex-1 mb-4 font-mono"
                style={{ color: "var(--text-dim)" }}
              >
                {proj.description}
              </p>

              {/* Stack tags */}
              <div className="flex flex-wrap gap-1.5 mb-5">
                {proj.stack.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] px-2 py-0.5 border font-mono"
                    style={{
                      background: a.tag,
                      borderColor: a.tagBorder,
                      color: a.tagText,
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Metrics */}
              <div
                className="flex gap-5 border-t pt-4"
                style={{ borderColor: "var(--border)" }}
              >
                {proj.metrics.map((m) => (
                  <div key={m.label}>
                    <div
                      className="font-ui text-[17px] font-bold"
                      style={{ color: a.metric }}
                    >
                      {m.value}
                    </div>
                    <div
                      className="text-[10px] tracking-[1px] font-mono uppercase"
                      style={{ color: "var(--text-dim)" }}
                    >
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
