"use client";
import { useEffect, useRef, useState } from "react";
import { portfolioData } from "@/lib/data";

const RESPONSES: { match: RegExp; msg: string; cls: string }[] = [
  {
    match: /hello|hi|hey|sup/i,
    msg: "> Hello! Vimal will get back to you soon at mrvimal0501@gmail.com",
    cls: "text-[var(--green)]",
  },
  {
    match: /hire|job|work|opportunity|offer|recruit/i,
    msg: "> Excellent! Please email mrvimal0501@gmail.com — always open to new opportunities.",
    cls: "text-[var(--green)]",
  },
  {
    match: /skill|stack|tech|react|node/i,
    msg: "> Stack: React.js · Node.js · Express · MongoDB · JWT · Tailwind CSS · Python",
    cls: "text-[var(--cyan)]",
  },
  {
    match: /github|code|repo/i,
    msg: "> GitHub: github.com/Mr-Vimal — check out Tech Space and the restaurant site!",
    cls: "text-[var(--cyan)]",
  },
  {
    match: /project/i,
    msg: "> Projects: Tech Space (full-stack) · Mummy's Briyani (restaurant) · Library Mgmt (Python)",
    cls: "text-[var(--cyan)]",
  },
  {
    match: /where|location|sri lanka|vavuniya/i,
    msg: "> Based in Vavuniya, Sri Lanka. Open to remote and relocation.",
    cls: "text-[var(--amber)]",
  },
  {
    match: /experience|work|years/i,
    msg: "> Experience: Technician @ Dialog-Green Engineers (2025–present) · Technical Officer @ Hirdaramani Fashion (2024)",
    cls: "text-[var(--cyan)]",
  },
  {
    match: /help|\?/i,
    msg: "> Commands: hello · hire · skills · github · projects · location · experience",
    cls: "text-[var(--text-dim)]",
  },
];

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [outputCls, setOutputCls] = useState("text-[var(--text-dim)]");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const handleSend = () => {
    const val = input.trim();
    if (!val) return;
    setOutput("> Processing...");
    setOutputCls("text-[var(--text-dim)]");
    setTimeout(() => {
      const found = RESPONSES.find((r) => r.match.test(val));
      if (found) {
        setOutput(found.msg);
        setOutputCls(found.cls);
      } else {
        setOutput("> Message logged. Vimal will reply at: mrvimal0501@gmail.com");
        setOutputCls("text-[var(--green)]");
      }
    }, 500);
    setInput("");
  };

  return (
    <section id="contact" className="py-28 px-6 max-w-[1100px] mx-auto" ref={sectionRef}>
      {/* Header */}
      <div className="flex items-center gap-3 mb-14 reveal">
        <span className="text-[11px] tracking-[2px]" style={{ color: "var(--amber)" }}>
          04 //
        </span>
        <h2
          className="font-display text-[36px] tracking-[4px]"
          style={{ color: "var(--green)", textShadow: "0 0 30px rgba(0,255,136,0.3)" }}
        >
          CONNECT
        </h2>
        <div
          className="flex-1 h-px ml-2"
          style={{ background: "linear-gradient(90deg, var(--border-bright), transparent)" }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8">
        {/* Terminal */}
        <div
          className="reveal border border-border"
          style={{
            background: "var(--bg1)",
            borderTop: "2px solid var(--cyan)",
            boxShadow: "0 0 60px rgba(0,229,255,0.06)",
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
            <span className="ml-auto text-[10px] tracking-[1px] font-mono" style={{ color: "var(--text-dim)" }}>
              vimal@os:~/connect — bash
            </span>
          </div>

          <div className="p-5">
            {/* Contact info grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {[
                { label: "PHONE", value: portfolioData.phone, href: `tel:${portfolioData.phone}`, color: "var(--cyan)" },
                { label: "EMAIL", value: portfolioData.email, href: `mailto:${portfolioData.email}`, color: "var(--cyan)" },
                { label: "GITHUB", value: `github.com/${portfolioData.github}`, href: `https://github.com/${portfolioData.github}`, color: "var(--green)" },
                { label: "LOCATION", value: portfolioData.location, href: null, color: "var(--amber)" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="p-3 border border-border"
                  style={{ background: "var(--bg2)" }}
                >
                  <div className="text-[9px] tracking-[3px] mb-1 font-mono" style={{ color: "var(--text-dim)" }}>
                    {item.label}
                  </div>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="text-[13px] font-mono transition-all duration-200 hover:brightness-125"
                      style={{ color: item.color }}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-[13px] font-mono" style={{ color: item.color }}>
                      {item.value}
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* Instructions */}
            <div
              className="text-[11px] mb-3 font-mono"
              style={{ color: "var(--text-dim)" }}
            >
              // Type a message — try: hello · hire · skills · github · projects
            </div>

            {/* Input row */}
            <div
              className="flex items-center border border-border"
              style={{ background: "var(--bg2)" }}
            >
              <span
                className="px-4 py-2.5 text-[12px] font-mono whitespace-nowrap flex-shrink-0"
                style={{ color: "var(--green)" }}
              >
                guest@vimal.dev:~$
              </span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="send_message --to=vimal"
                className="flex-1 bg-transparent border-none outline-none text-[13px] py-2.5 font-mono placeholder:opacity-30"
                style={{ color: "var(--cyan)", caretColor: "var(--green)" }}
                autoComplete="off"
                spellCheck={false}
              />
              <button
                onClick={handleSend}
                className="px-4 py-2.5 text-[11px] border-l border-border font-mono tracking-[1px] transition-colors duration-150"
                style={{ color: "var(--green)" }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.background = "rgba(0,255,136,0.08)")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.background = "transparent")
                }
              >
                SEND
              </button>
            </div>

            {/* Output */}
            {output && (
              <div className={`mt-3 text-[12px] font-mono ${outputCls}`}>{output}</div>
            )}
          </div>
        </div>

        {/* Sidebar: Education + References */}
        <div className="flex flex-col gap-5">
          {/* Education */}
          <div
            className="reveal border border-border p-5"
            style={{ background: "var(--bg1)" }}
          >
            <div
              className="text-[10px] tracking-[3px] mb-4 font-mono"
              style={{ color: "var(--amber)" }}
            >
              // EDUCATION
            </div>
            <ul className="space-y-3">
              {portfolioData.education.map((edu, i) => (
                <li key={i} className="pl-3 border-l-2" style={{ borderColor: "var(--border-bright)" }}>
                  <div className="text-[12px] font-mono" style={{ color: "var(--text)" }}>
                    {edu.degree}
                  </div>
                  <div className="text-[11px] font-mono mt-0.5" style={{ color: "var(--text-dim)" }}>
                    {edu.school}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* References */}
          <div
            className="reveal border border-border p-5"
            style={{ background: "var(--bg1)" }}
          >
            <div
              className="text-[10px] tracking-[3px] mb-4 font-mono"
              style={{ color: "var(--cyan)" }}
            >
              // REFERENCES
            </div>
            <div className="space-y-4">
              {portfolioData.references.map((ref, i) => (
                <div key={i}>
                  <div className="text-[13px] font-mono" style={{ color: "var(--green)" }}>
                    {ref.name}
                  </div>
                  <div className="text-[11px] font-mono" style={{ color: "var(--text-dim)" }}>
                    {ref.role}
                  </div>
                  {ref.email !== "—" && (
                    <a
                      href={`mailto:${ref.email}`}
                      className="text-[11px] font-mono transition-colors duration-150"
                      style={{ color: "var(--cyan)" }}
                    >
                      {ref.email}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
