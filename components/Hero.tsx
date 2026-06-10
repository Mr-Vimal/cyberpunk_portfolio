"use client";
import { useEffect, useRef, useState } from "react";

const TERMINAL_SEQUENCE = [
  { type: "out", text: "Vimal Thasan // Junior Full-Stack Dev & ICT Technician", cls: "text-text" },
  { type: "out", text: "Location: Vavuniya, Sri Lanka", cls: "text-[var(--text-dim)]" },
  { type: "out", text: "> STATUS: OPEN TO OPPORTUNITIES", cls: "text-[var(--green)]" },
];

const CYCLING_CMDS = [
  "ls ./skills --color=auto",
  "cat experience.log | grep 'SUCCESS'",
  "git log --oneline --graph",
  "npm run build --env=production",
  "ping recruiter.io --count=∞",
  "docker ps --filter status=running",
  "curl -X POST api/hire --data '{candidate: vimal}'",
];

export default function Hero() {
  const [outputLines, setOutputLines] = useState<typeof TERMINAL_SEQUENCE>([]);
  const [cycleText, setCycleText] = useState("");
  const [typing, setTyping] = useState(false);
  const phaseRef = useRef(0);
  const cmdRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  // Show output lines one at a time
  useEffect(() => {
    const timer = setTimeout(() => {
      let i = 0;
      const addLine = () => {
        if (i < TERMINAL_SEQUENCE.length) {
          setOutputLines((prev) => [...prev, TERMINAL_SEQUENCE[i]]);
          i++;
          timerRef.current = setTimeout(addLine, 400);
        } else {
          setTimeout(startCycle, 500);
        }
      };
      addLine();
    }, 3600);
    return () => clearTimeout(timer);
  }, []);

  const typeCmd = (cmd: string, cb: () => void) => {
    let i = 0;
    setTyping(true);
    setCycleText("");
    const type = () => {
      if (i < cmd.length) {
        setCycleText((prev) => prev + cmd[i]);
        i++;
        timerRef.current = setTimeout(type, 55);
      } else {
        setTyping(false);
        timerRef.current = setTimeout(cb, 2200);
      }
    };
    type();
  };

  const startCycle = () => {
    const next = () => {
      const cmd = CYCLING_CMDS[cmdRef.current % CYCLING_CMDS.length];
      cmdRef.current++;
      typeCmd(cmd, next);
    };
    next();
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center pt-20 pb-16 px-6 max-w-[1100px] mx-auto relative overflow-hidden"
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,255,136,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,136,0.03) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Corner decorators */}
      <div className="absolute top-24 right-6 text-[10px] text-[var(--text-dim)] font-mono hidden lg:block">
        <div>SYS:ONLINE</div>
        <div style={{ color: "var(--green)" }}>NET:CONNECTED</div>
        <div style={{ color: "var(--amber)" }}>MODE:DEV</div>
      </div>

      <p
        className="hero-1 text-[11px] tracking-[4px] font-mono mb-4"
        style={{ color: "var(--cyan)" }}
      >
        <span style={{ color: "var(--green)" }}>&gt;&nbsp;</span>
        SYSTEM INITIALIZED // USER_PROFILE LOADED
      </p>

      {/* Glitch name */}
      <h1
        className="hero-2 font-display leading-[0.88] tracking-[6px] select-none"
        style={{ fontSize: "clamp(72px, 12vw, 160px)" }}
      >
        <span
          className="glitch-text block"
          data-text="VIMAL"
          style={{
            color: "var(--green)",
            textShadow: "0 0 40px rgba(0,255,136,0.35)",
          }}
        >
          VIMAL
        </span>
        <span
          className="glitch-text block"
          data-text="THASAN"
          style={{
            color: "var(--cyan)",
            textShadow: "0 0 40px rgba(0,229,255,0.35)",
          }}
        >
          THASAN
        </span>
      </h1>

      <p
        className="hero-3 font-ui text-[clamp(13px,2.2vw,20px)] tracking-[6px] mt-3"
        style={{ color: "var(--text-dim)" }}
      >
        FULL-STACK DEVELOPER
        <span style={{ color: "var(--amber)" }}> &amp; </span>
        ICT TECHNICIAN
      </p>

      {/* Terminal card */}
      <div
        className="hero-4 mt-10 max-w-[640px] border border-border"
        style={{
          background: "var(--bg1)",
          borderTop: "2px solid var(--green)",
          boxShadow:
            "0 0 40px rgba(0,255,136,0.06), inset 0 0 30px rgba(0,0,0,0.5)",
        }}
      >
        {/* Title bar */}
        <div
          className="flex items-center gap-2 px-4 py-2 border-b border-border"
          style={{ background: "var(--bg2)" }}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-auto text-[10px] text-[var(--text-dim)] tracking-[1px]">
            vimal@os:~ — bash
          </span>
        </div>

        {/* Body */}
        <div className="p-5 min-h-[150px]">
          {/* Initial command */}
          <div className="text-[13px] mb-1">
            <span style={{ color: "var(--green)" }}>vimal@os:~$</span>{" "}
            <span style={{ color: "var(--cyan)" }}>whoami</span>
          </div>
          {outputLines.map((line, i) => (
            <div key={i} className={`text-[13px] mb-1 ${line?.cls ?? ""}`}>
              {line?.text}
            </div>
          ))}

          {/* Cycling command line */}
          {outputLines.length === TERMINAL_SEQUENCE.length && (
            <div className="text-[13px] mt-2">
              <span style={{ color: "var(--green)" }}>vimal@os:~$</span>{" "}
              <span style={{ color: "var(--cyan)" }}>{cycleText}</span>
              <span className="cursor-blink" />
            </div>
          )}

          {/* Placeholder cursor before cycling starts */}
          {outputLines.length < TERMINAL_SEQUENCE.length && (
            <div className="text-[13px] mt-2">
              <span style={{ color: "var(--green)" }}>vimal@os:~$</span>{" "}
              <span className="cursor-blink" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
