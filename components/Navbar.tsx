"use client";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { label: "HOME", href: "#hero" },
  { label: "SKILLS", href: "#skills" },
  { label: "XP", href: "#experience" },
  { label: "PROJECTS", href: "#projects" },
  { label: "CONTACT", href: "#contact" },
];

const DAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

export default function Navbar() {
  const [clock, setClock] = useState("--:--:-- ---");
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const h = String(now.getHours()).padStart(2, "0");
      const m = String(now.getMinutes()).padStart(2, "0");
      const s = String(now.getSeconds()).padStart(2, "0");
      setClock(`${h}:${m}:${s} ${DAYS[now.getDay()]}`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { threshold: 0.3 }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 h-12 z-[100] flex items-center px-6 border-b border-border backdrop-blur-sm"
      style={{ background: "rgba(3,8,6,0.95)" }}>
      {/* Logo */}
      <a href="#hero" className="font-display text-[22px] tracking-[3px] mr-auto"
        style={{ color: "var(--green)", textShadow: "0 0 20px var(--green)" }}>
        VIMAL<span style={{ color: "var(--cyan)" }}>_OS</span>
      </a>

      {/* Links */}
      <div className="hidden sm:flex gap-1">
        {NAV_ITEMS.map((item) => {
          const isActive = active === item.href.replace("#", "");
          return (
            <a
              key={item.href}
              href={item.href}
              className="text-[11px] tracking-[1px] px-3 py-1.5 border transition-all duration-200 font-mono"
              style={{
                color: isActive ? "var(--green)" : "var(--text-dim)",
                borderColor: isActive ? "var(--border-bright)" : "transparent",
                background: isActive ? "rgba(0,255,136,0.04)" : "transparent",
                textShadow: isActive ? "0 0 8px var(--green)" : "none",
              }}
            >
              <span style={{ color: "rgba(0,255,136,0.4)" }}>./</span>
              {item.label}
            </a>
          );
        })}
      </div>

      {/* Clock */}
      <div
        className="ml-5 text-[11px] tracking-[1px] border border-border px-3 py-1 min-w-[158px] text-center font-mono hidden sm:block"
        style={{ color: "var(--amber)" }}
      >
        {clock}
      </div>

      {/* Status dot */}
      <div
        className="ml-3 w-[6px] h-[6px] rounded-full pulse-dot flex-shrink-0"
        style={{ background: "var(--green)" }}
      />
    </nav>
  );
}
