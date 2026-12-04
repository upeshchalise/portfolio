"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Explorer } from "@/components/Explorer";
import { SideNav } from "@/components/Sidenav";

type MockAnswer = {
  question: string;
  answer: string;
};

type TerminalEntry =
  | { type: "command"; command: string; output: string }
  | ({ type: "answer" } & MockAnswer);

type PortfolioContext = {
  name: string;
  headline: string;
  location: string;
  skills: string[];
  experience: { company: string; role: string; startDate: string; endDate: string | null; bullets: string[] }[];
  projects: { name: string; description: string; demoUrl: string | null }[];
  education: { title: string; institution: string; startDate: string; endDate: string | null }[];
};

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
}[character] ?? character));

const getMockAnswer = (question: string, data: PortfolioContext): string => {
  const normalizedQuestion = question.toLowerCase();

  if (/skill|technology|stack|language/.test(normalizedQuestion)) {
    return `${escapeHtml(data.name)}'s skills include ${data.skills.map(escapeHtml).join(", ") || "skills listed on the portfolio"}.`;
  }
  if (/experience|work|job|cubit/.test(normalizedQuestion)) {
    return data.experience.map((item) => `<strong>${escapeHtml(item.role)}</strong> at ${escapeHtml(item.company)} (${escapeHtml(item.startDate)} – ${escapeHtml(item.endDate ?? "Present")})${item.bullets.length ? `: ${item.bullets.map(escapeHtml).join("; ")}` : ""}`).join("<br>") || "No experience entries are listed yet.";
  }
  if (/project|portfolio|image/.test(normalizedQuestion)) {
    return data.projects.map((item) => {
      const name = escapeHtml(item.name);
      const url = item.demoUrl && /^https?:\/\//i.test(item.demoUrl) ? escapeHtml(item.demoUrl) : null;
      return `${url ? `<a href="${url}">${name}</a>` : name}: ${escapeHtml(item.description)}`;
    }).join("<br>") || "No projects are listed yet.";
  }
  if (/education|study|college|degree/.test(normalizedQuestion)) {
    return data.education.map((item) => `${escapeHtml(item.title)} at ${escapeHtml(item.institution)} (${escapeHtml(item.startDate)} – ${escapeHtml(item.endDate ?? "Present")})`).join("<br>") || "No education entries are listed yet.";
  }
  if (/contact|email|reach/.test(normalizedQuestion)) {
    return "Use the Contact page to get in touch.";
  }

  return `${escapeHtml(data.name)}${data.headline ? ` is a ${escapeHtml(data.headline)}` : ""}${data.location ? ` based in ${escapeHtml(data.location)}` : ""}. Ask about skills, experience, projects, education, or contact.`;
};

const sanitizeResponseHtml = (html: string): string => {
  const parsed = new DOMParser().parseFromString(html, "text/html");
  const allowedTags = new Set([
    "A", "B", "BLOCKQUOTE", "BR", "CODE", "EM", "I", "LI", "OL", "P", "PRE", "SPAN", "STRONG", "UL",
  ]);
  const discardedTags = new Set(["IFRAME", "OBJECT", "SCRIPT", "STYLE", "SVG", "TEMPLATE"]);

  const cleanNode = (node: Node) => {
    for (const child of Array.from(node.childNodes)) {
      if (child.nodeType !== Node.ELEMENT_NODE) {
        if (child.nodeType !== Node.TEXT_NODE) child.remove();
        continue;
      }

      const element = child as Element;
      if (discardedTags.has(element.tagName)) {
        element.remove();
        continue;
      }

      cleanNode(element);
      if (!allowedTags.has(element.tagName)) {
        element.replaceWith(...Array.from(element.childNodes));
        continue;
      }

      const href = element.tagName === "A" ? element.getAttribute("href") : null;
      for (const attribute of Array.from(element.attributes)) {
        element.removeAttribute(attribute.name);
      }
      if (href && element.tagName === "A") {
        try {
          const url = new URL(href, window.location.origin);
          if (["http:", "https:", "mailto:"].includes(url.protocol)) {
            element.setAttribute("href", href);
            element.setAttribute("target", "_blank");
            element.setAttribute("rel", "noopener noreferrer");
          }
        } catch {
          // Invalid links are rendered as plain text.
        }
      }
    }
  };

  cleanNode(parsed.body);
  return parsed.body.innerHTML;
};

const getMockTerminalOutput = (command: string): string => {
  const [name, ...args] = command.split(/\s+/);

  switch (name.toLowerCase()) {
    case "help":
      return "Available commands: help, whoami, pwd, ls, echo <text>, clear. Use /ask <question> to ask about me.";
    case "whoami":
      return "guest";
    case "pwd":
      return "/home/portfolio";
    case "ls":
      return "about  blog  contact  projects";
    case "echo":
      return args.join(" ");
    default:
      return `zsh: command not found: ${name}`;
  }
};

export const SidebarWorkspace = ({
  githubUrl,
  linkedinUrl,
  email,
  portfolioContext,
}: {
  githubUrl: string | null;
  linkedinUrl: string | null;
  email: string | null;
  portfolioContext: PortfolioContext;
}) => {
  const [explorerOpen, setExplorerOpen] = useState(true);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [command, setCommand] = useState("");
  const [terminalHistory, setTerminalHistory] = useState<TerminalEntry[]>([]);
  const terminalInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (terminalOpen) terminalInputRef.current?.focus();
  }, [terminalOpen, terminalHistory]);

  const submitCommand = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const submittedCommand = command.trim();
    if (!submittedCommand) return;

    if (/^\/ask(?:\s|$)/i.test(submittedCommand)) {
      const question = submittedCommand.replace(/^\/ask\s*/i, "").trim();
      if (!question) return;
      const answer = sanitizeResponseHtml(getMockAnswer(question, portfolioContext));
      setTerminalHistory((history) => [
        ...history,
        { type: "answer", question, answer },
      ]);
    } else if (submittedCommand.toLowerCase() === "clear") {
      setTerminalHistory([]);
    } else {
      setTerminalHistory((history) => [
        ...history,
        {
          type: "command",
          command: submittedCommand,
          output: getMockTerminalOutput(submittedCommand),
        },
      ]);
    }
    setCommand("");
  };

  return (
    <>
      <SideNav
        githubUrl={githubUrl}
        linkedinUrl={linkedinUrl}
        email={email}
        explorerOpen={explorerOpen}
        onExplorerToggle={() => setExplorerOpen((open) => !open)}
        terminalOpen={terminalOpen}
        onTerminalToggle={() => setTerminalOpen((open) => !open)}
      />
      {explorerOpen && <Explorer />}
      {terminalOpen && (
        <section
          aria-label="Terminal panel"
          className={`fixed inset-x-0 bottom-0 z-40 flex h-64 flex-col border-t border-[#333333] bg-[#1e1e1e] text-[#cccccc] shadow-2xl ${explorerOpen ? "sm:left-72" : "sm:left-12"}`}
        >
          <header className="flex h-9 shrink-0 items-center justify-between border-b border-[#333333] px-4 text-xs uppercase tracking-wide">
            <div className="flex h-full items-center gap-5">
              <span className="flex h-full items-center border-b border-[#007acc] text-[#cccccc]">Terminal</span>
              <span className="text-[#858585]">Output</span>
              <span className="text-[#858585]">Debug Console</span>
            </div>
            <button
              type="button"
              onClick={() => setTerminalOpen(false)}
              aria-label="Close terminal"
              className="text-lg leading-none text-[#858585] hover:text-white"
            >
              ×
            </button>
          </header>
          <div className="flex-1 overflow-auto p-4 font-mono text-sm">
            <p><span className="text-[#4ec9b0]">{portfolioContext.name.toLowerCase().replace(/\s+/g, "-")}@portfolio</span><span className="text-[#858585]">:</span><span className="text-[#569cd6]">~</span><span className="text-[#cccccc]">$</span> Welcome to my portfolio.</p>
            <p className="mt-1 text-[#858585]">Use terminal commands, or type /ask followed by a question to ask my portfolio agent about me.</p>
            {terminalHistory.map((entry, index) => (
              <div className="mt-3 space-y-1" key={`${entry.type}-${index}`}>
                {entry.type === "command" ? (
                  <>
                    <p><span className="text-[#4ec9b0]">{portfolioContext.name.toLowerCase().replace(/\s+/g, "-")}@portfolio</span><span className="text-[#858585]">:</span><span className="text-[#569cd6]">~</span><span className="text-[#cccccc]">$</span> {entry.command}</p>
                    {entry.output && <p className="whitespace-pre-wrap text-[#cccccc]">{entry.output}</p>}
                  </>
                ) : (
                  <>
                    <p><span className="text-[#4ec9b0]">{portfolioContext.name.toLowerCase().replace(/\s+/g, "-")}@portfolio</span><span className="text-[#858585]">:</span><span className="text-[#569cd6]">~</span><span className="text-[#cccccc]">$</span> /ask {entry.question}</p>
                    <div
                      className="terminal-ai-response whitespace-pre-wrap text-[#ce9178] [&_a]:text-[#3794ff] [&_a]:underline [&_a]:underline-offset-2 [&_blockquote]:border-l [&_blockquote]:border-[#858585] [&_blockquote]:pl-3 [&_code]:rounded [&_code]:bg-[#2d2d2d] [&_code]:px-1 [&_li]:ml-5 [&_li]:list-disc [&_ol]:list-decimal [&_p]:my-1 [&_pre]:overflow-x-auto [&_pre]:rounded [&_pre]:bg-[#252526] [&_pre]:p-2 [&_strong]:font-bold [&_ul]:my-1"
                      dangerouslySetInnerHTML={{ __html: entry.answer }}
                    />
                  </>
                )}
              </div>
            ))}
            <form onSubmit={submitCommand} className="mt-3 flex items-center gap-2">
              <label htmlFor="terminal-command" className="shrink-0">
                <span className="text-[#4ec9b0]">{portfolioContext.name.toLowerCase().replace(/\s+/g, "-")}@portfolio</span><span className="text-[#858585]">:</span><span className="text-[#569cd6]">~</span><span className="text-[#cccccc]">$</span>
              </label>
              <input
                ref={terminalInputRef}
                id="terminal-command"
                aria-label="Enter a terminal command"
                autoComplete="off"
                spellCheck={false}
                value={command}
                onChange={(event) => setCommand(event.target.value)}
                className="min-w-0 flex-1 bg-transparent text-[#cccccc] outline-none"
              />
            </form>
          </div>
        </section>
      )}
    </>
  );
};
