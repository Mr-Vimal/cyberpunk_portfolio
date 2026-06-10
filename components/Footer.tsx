"use client";
import { useEffect, useRef, useState } from "react";

export default function Footer() {
  const startRef = useRef(Date.now());
  const [uptime, setUptime] = useState("00:00:00");

  useEffect(() => {
    const id = setInterval(() => {
      const diff = Math.floor((Date.now() - startRef.current) / 1000);
      const h = String(Math.floor(diff / 3600)).padStart(2, "0");
      const m = String(Math.floor((diff % 3600) / 60)).padStart(2, "0");
      const s = String(diff % 60).padStart(2, "0");
      setUptime(`${h}:${m}:${s}`);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer
      className="border-t border-border py-8 px-6 text-center max-w-[1100px] mx-auto"
    >
      <p className="text-[11px] font-mono tracking-[1px]" style={{ color: "var(--text-dim)" }}>
        VIMAL_OS v2.5&nbsp;&nbsp;|&nbsp;&nbsp;Built with{" "}
        <span style={{ color: "var(--green)" }}>♥</span> by Vimal Thasan&nbsp;&nbsp;|&nbsp;&nbsp;
        <span style={{ color: "var(--green)" }}>&copy;</span> 2025
      </p>
      <p className="text-[10px] font-mono mt-2 opacity-40" style={{ color: "var(--text-dim)" }}>
        ALL SYSTEMS NOMINAL // UPTIME: {uptime}
      </p>
    </footer>
  );
}
