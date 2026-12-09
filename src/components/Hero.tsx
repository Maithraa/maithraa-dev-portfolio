import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
  Terminal as TerminalIcon,
} from 'lucide-react';
import { ACHIEVEMENTS, EDUCATION, PROFILE, PROJECTS } from '../data/portfolioData';

const COMMAND_PRESETS = ['whoami', 'projects', 'achievements', 'education', 'contact'] as const;

function runTerminalCommand(raw: string): string[] {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return [];
  if (cmd === 'help') {
    return [
      'Available commands:',
      '  whoami        -> identity & current focus',
      '  projects      -> flagship shipped systems',
      '  achievements  -> hackathons, NPTEL & CodeChef',
      '  education     -> Kongu Engineering College & schooling',
      '  contact       -> email, GitHub & LinkedIn',
      '  clear         -> reset terminal output',
    ];
  }
  if (cmd === 'whoami') {
    return [
      `${PROFILE.fullName} (${PROFILE.handle})`,
      `Role     : ${PROFILE.roleHeadline}`,
      `Degree   : ${PROFILE.degreeShort}`,
      `College  : ${PROFILE.college}, ${PROFILE.location}`,
      `Focus    : Explainable AI, Computer Vision, Full-Stack & IoT`,
    ];
  }
  if (cmd === 'projects') {
    return PROJECTS.slice(0, 5).map(
      (p, idx) => `0${idx + 1}. ${p.title.padEnd(26, ' ')} [${p.badge}]`
    );
  }
  if (cmd === 'achievements') {
    return ACHIEVEMENTS.map((a) => `* ${a.title} — ${a.tag}`);
  }
  if (cmd === 'education') {
    return EDUCATION.map((e) => `[${e.period}] ${e.degree} — ${e.metrics.join(' | ')}`);
  }
  if (cmd === 'contact') {
    return [
      `Email    : ${PROFILE.email}`,
      `Academic : ${PROFILE.academicEmail}`,
      `GitHub   : ${PROFILE.githubUrl}`,
      `LinkedIn : ${PROFILE.linkedinUrl}`,
    ];
  }
  return [`Command not found: "${cmd}". Type "help" or click a preset above.`];
}

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [termInput, setTermInput] = useState('');
  const [history, setHistory] = useState<{ cmd: string; output: string[] }[]>([
    { cmd: 'whoami', output: runTerminalCommand('whoami') },
  ]);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  const execute = (cmd: string) => {
    const clean = cmd.trim();
    if (!clean) return;
    if (clean.toLowerCase() === 'clear') {
      setHistory([]);
      setTermInput('');
      return;
    }
    setHistory((prev) => [...prev.slice(-3), { cmd: clean, output: runTerminalCommand(clean) }]);
    setTermInput('');
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="home" className="relative px-4 pb-20 pt-32 sm:pt-36">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
        {/* Left column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          {/* Availability + Identity Pill */}
          <div className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-700 dark:text-cyan-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>Open to Internships, Hackathons &amp; Collaborations</span>
            <span className="hidden text-slate-400 sm:inline">·</span>
            <span className="hidden items-center gap-1 text-slate-600 dark:text-slate-300 sm:inline-flex">
              <MapPin className="h-3 w-3 text-cyan-400" /> Erode, India
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl dark:text-white">
            <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-emerald-400 bg-clip-text text-transparent">
              Software Developer
            </span>
            <span className="mt-2 block text-2xl font-semibold text-slate-700 sm:text-3xl dark:text-slate-200">
              crafting modern web, AI &amp; real-world apps.
            </span>
          </h1>

          <div className="mt-4 flex items-center gap-3">
            <img
              src={PROFILE.avatarUrl}
              alt={PROFILE.fullName}
              className="h-11 w-11 rounded-2xl border border-cyan-400/40 object-cover shadow-md"
            />
            <div>
              <p className="font-display text-base font-semibold text-slate-900 dark:text-white">
                {PROFILE.fullName}{' '}
                <span className="font-mono text-xs font-normal text-cyan-600 dark:text-cyan-400">
                  ({PROFILE.handle})
                </span>
              </p>
              <p className="flex items-center gap-1.5 font-mono text-xs text-slate-600 dark:text-slate-300">
                <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                <motion.span
                  key={roleIndex}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {PROFILE.roles[roleIndex]}
                </motion.span>
              </p>
            </div>
          </div>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {PROFILE.bio}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5 hover:shadow-cyan-500/35"
            >
              Explore Case Studies
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <button
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-4 py-3 font-mono text-xs font-medium text-slate-800 backdrop-blur transition hover:border-cyan-400/60 dark:border-white/15 dark:bg-white/5 dark:text-slate-200"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span>Copied {PROFILE.email}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-cyan-400" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300 bg-white/80 text-slate-700 transition hover:border-cyan-400/60 hover:text-cyan-500 dark:border-white/15 dark:bg-white/5 dark:text-slate-200"
            >
              <Github className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-300 bg-white/80 text-slate-700 transition hover:border-cyan-400/60 hover:text-sky-400 dark:border-white/15 dark:bg-white/5 dark:text-slate-200"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        {/* Right column: Interactive Developer Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: 'easeOut' }}
          className="lg:col-span-5"
        >
          <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 text-slate-100 shadow-2xl shadow-cyan-950/20 dark:border-white/15">
            {/* Top glow line */}
            <div className="h-px w-full bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent" />

            {/* Window chrome */}
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                <TerminalIcon className="h-3.5 w-3.5 text-cyan-400" />
                maithraa@kec-it:~
              </span>
              <span className="font-mono text-[10px] text-emerald-400">● live</span>
            </div>

            {/* Quick command pills */}
            <div className="flex flex-wrap gap-1.5 border-b border-white/10 bg-white/[0.02] px-4 py-2.5">
              {COMMAND_PRESETS.map((preset) => (
                <button
                  key={preset}
                  onClick={() => execute(preset)}
                  className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-cyan-300 transition hover:border-cyan-400/50 hover:bg-cyan-400/15"
                >
                  $ {preset}
                </button>
              ))}
            </div>

            {/* Output */}
            <div className="h-64 space-y-3 overflow-y-auto p-4 font-mono text-xs leading-relaxed">
              {history.length === 0 && (
                <p className="text-slate-500">Terminal cleared. Click a preset or type &ldquo;help&rdquo;.</p>
              )}
              {history.map((entry, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center gap-2 text-cyan-300">
                    <span className="text-emerald-400">❯</span>
                    <span>{entry.cmd}</span>
                  </div>
                  <div className="space-y-0.5 pl-4 text-slate-300">
                    {entry.output.map((line, i) => (
                      <div key={i} className="whitespace-pre-wrap break-words">
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive prompt */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                execute(termInput);
              }}
              className="flex items-center gap-2 border-t border-white/10 bg-white/[0.02] px-4 py-3 font-mono text-xs"
            >
              <span className="text-emerald-400">❯</span>
              <input
                value={termInput}
                onChange={(e) => setTermInput(e.target.value)}
                placeholder='Type "help", "projects", "skills", or "clear"...'
                className="w-full bg-transparent text-slate-100 placeholder:text-slate-500 focus:outline-none"
              />
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
