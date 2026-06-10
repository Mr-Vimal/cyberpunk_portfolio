"use client";
import { useEffect, useRef, useState } from "react";

interface BiosLine {
  text: string;
  color: string;
  delay: number;
}

const BIOS_LINES: BiosLine[] = [
  {
    text: "VIMAL-OS BIOS v2.5.0  Copyright (C) 2025",
    color: "#ffffff",
    delay: 80,
  },
  { text: "\u00a0", color: "#888", delay: 60 },
  {
    text: "CPU: Vimal Thasan @ Full-Stack Dev Mode",
    color: "#aaaaaa",
    delay: 60,
  },
  { text: "RAM: 8192MB OK", color: "#aaaaaa", delay: 60 },
  { text: "BIOS DATE: 05/01/2025", color: "#aaaaaa", delay: 60 },
  { text: "\u00a0", color: "#888", delay: 40 },
  { text: "Detecting primary boot device...", color: "#888888", delay: 120 },
  { text: "Boot device: /dev/portfolio  [OK]", color: "#00ff88", delay: 80 },
  { text: "\u00a0", color: "#888", delay: 40 },
  { text: "Loading kernel modules:", color: "#888888", delay: 60 },
  {
    text: "  [################] react.ko           loaded",
    color: "#00cc66",
    delay: 70,
  },
  {
    text: "  [################] nodejs.ko          loaded",
    color: "#00cc66",
    delay: 70,
  },
  {
    text: "  [################] mongodb.ko         loaded",
    color: "#00cc66",
    delay: 70,
  },
  {
    text: "  [################] jwt-auth.ko        loaded",
    color: "#00cc66",
    delay: 70,
  },
  {
    text: "  [################] creativity.ko      loaded",
    color: "#00e5ff",
    delay: 70,
  },
  {
    text: "  [################] tailwind.ko        loaded",
    color: "#00e5ff",
    delay: 70,
  },
  { text: "\u00a0", color: "#888", delay: 40 },
  { text: "Initializing VIMAL_OS...", color: "#888888", delay: 140 },
  { text: "\u00a0", color: "#888", delay: 40 },
  {
    text: "██╗   ██╗██╗███╗   ███╗ █████╗ ██╗      ██████╗ ███████╗",
    color: "#00ff88",
    delay: 30,
  },
  {
    text: "██║   ██║██║████╗ ████║██╔══██╗██║     ██╔═══██╗██╔════╝",
    color: "#00ff88",
    delay: 30,
  },
  {
    text: "██║   ██║██║██╔████╔██║███████║██║     ██║   ██║███████╗",
    color: "#00ff88",
    delay: 30,
  },
  {
    text: "╚██╗ ██╔╝██║██║╚██╔╝██║██╔══██║██║     ██║   ██║╚════██║",
    color: "#00cc66",
    delay: 30,
  },
  {
    text: " ╚████╔╝ ██║██║ ╚═╝ ██║██║  ██║███████╗╚██████╔╝███████║",
    color: "#00cc66",
    delay: 30,
  },
  {
    text: "  ╚═══╝  ╚═╝╚═╝     ╚═╝╚═╝  ╚═╝╚══════╝ ╚═════╝ ╚══════╝",
    color: "#00aa44",
    delay: 30,
  },
  { text: "\u00a0", color: "#888", delay: 40 },
  {
    text: "Boot sequence complete. Welcome, recruiter.",
    color: "#ffb300",
    delay: 300,
  },
];

interface Props {
  onDone: () => void;
}

export default function BiosScreen({ onDone }: Props) {
  const [lines, setLines] = useState<{ text: string; color: string }[]>([]);
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const indexRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  const hide = () => {
    setVisible(false);
    setTimeout(onDone, 600);
  };

  useEffect(() => {
    const run = () => {
      if (indexRef.current >= BIOS_LINES.length) {
        setTimeout(hide, 500);
        return;
      }
      const line = BIOS_LINES[indexRef.current];
      setLines((prev) => [...prev, { text: line.text, color: line.color }]);
      setProgress(Math.round((indexRef.current / BIOS_LINES.length) * 100));
      indexRef.current++;
      timerRef.current = setTimeout(run, line.delay);
    };
    timerRef.current = setTimeout(run, 300);
    return () => clearTimeout(timerRef.current);
  }, []);

  useEffect(() => {
    const skip = () => {
      clearTimeout(timerRef.current);
      hide();
    };
    window.addEventListener("keydown", skip, { once: true });
    return () => window.removeEventListener("keydown", skip);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[9000] bg-black flex flex-col p-10 overflow-hidden"
      style={{
        transition: "opacity 0.6s",
        opacity: visible ? 1 : 0,
      }}
      onClick={() => {
        clearTimeout(timerRef.current);
        hide();
      }}
    >
      <div className="flex-1 overflow-hidden">
        {lines.map((line, i) => (
          <div
            key={i}
            className="font-mono text-[13px] whitespace-pre leading-5"
            style={{ color: line.color }}
          >
            {line.text}
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="mt-6 mb-2 h-[2px] bg-[#111] overflow-hidden">
        <div
          className="h-full transition-all duration-100"
          style={{
            width: `${progress}%`,
            background: "linear-gradient(90deg, #00ff88, #00e5ff)",
            boxShadow: "0 0 12px #00ff88",
          }}
        />
      </div>
      <div className="text-right text-[11px] text-[#444] font-mono">
        [ CLICK OR PRESS ANY KEY TO SKIP ]
      </div>
    </div>
  );
}
