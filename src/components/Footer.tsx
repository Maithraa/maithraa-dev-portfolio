import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-slate-200/70 px-4 py-8 dark:border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-xs text-slate-500 sm:flex-row dark:text-slate-400">
        <p className="font-mono">
          © {new Date().getFullYear()} {PROFILE.fullName} · Engineered with React, TypeScript &amp; Tailwind CSS.
        </p>
        <a
          href="#home"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 font-mono text-xs text-slate-700 transition hover:border-cyan-400/50 hover:text-cyan-500 dark:border-white/10 dark:text-slate-300"
        >
          Back to top <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}
