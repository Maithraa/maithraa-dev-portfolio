import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Github,
  Linkedin,
  Mail,
  Moon,
  Search,
  Sun,
  Terminal,
} from 'lucide-react';
import { PROFILE, PROJECTS, ProjectItem } from '../data/portfolioData';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  dark: boolean;
  toggleTheme: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function CommandPalette({
  open,
  onClose,
  dark,
  toggleTheme,
  onSelectProject,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const actions = useMemo(() => {
    const navItems = [
      { id: 'nav-home', label: 'Go to Hero & Live Terminal', group: 'Navigation', href: '#home' },
      { id: 'nav-about', label: 'Go to Engineering Bento & Stats', group: 'Navigation', href: '#about' },
      { id: 'nav-skills', label: 'Go to Tech Stack Matrix', group: 'Navigation', href: '#skills' },
      { id: 'nav-projects', label: 'Go to Projects Showcase', group: 'Navigation', href: '#projects' },
      { id: 'nav-achievements', label: 'Go to Achievements & Education', group: 'Navigation', href: '#achievements' },
      { id: 'nav-contact', label: 'Go to Contact Hub', group: 'Navigation', href: '#contact' },
    ];

    const projectItems = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      label: `Inspect Case Study: ${p.title}`,
      sub: p.subtitle,
      group: 'Projects',
      project: p,
    }));

    return { navItems, projectItems };
  }, []);

  const q = query.trim().toLowerCase();
  const filteredNav = actions.navItems.filter((i) => i.label.toLowerCase().includes(q));
  const filteredProjects = actions.projectItems.filter(
    (i) => i.label.toLowerCase().includes(q) || i.sub.toLowerCase().includes(q)
  );

  const copyEmail = async () => {
    await navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/70 px-4 pt-24 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/15 dark:bg-surface"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5 dark:border-white/10">
              <Search className="h-4 w-4 text-cyan-500" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, open project case study, or run quick action..."
                className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-white"
              />
              <kbd className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-500 dark:bg-white/10 dark:text-slate-400">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto p-2">
              {/* Quick Actions */}
              <div className="px-2 py-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Quick Actions
              </div>
              <div className="grid grid-cols-2 gap-1.5 px-1 pb-2 sm:grid-cols-4">
                <button
                  onClick={copyEmail}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-medium text-slate-700 transition hover:border-cyan-400/50 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5 text-cyan-400" />}
                  {copied ? 'Copied!' : 'Copy Email'}
                </button>
                <button
                  onClick={() => {
                    toggleTheme();
                    onClose();
                  }}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-medium text-slate-700 transition hover:border-cyan-400/50 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                >
                  {dark ? <Sun className="h-3.5 w-3.5 text-amber-400" /> : <Moon className="h-3.5 w-3.5 text-indigo-500" />}
                  {dark ? 'Light Mode' : 'Dark Mode'}
                </button>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-medium text-slate-700 transition hover:border-cyan-400/50 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                >
                  <Github className="h-3.5 w-3.5" /> GitHub
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-medium text-slate-700 transition hover:border-cyan-400/50 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                >
                  <Linkedin className="h-3.5 w-3.5 text-sky-400" /> LinkedIn
                </a>
              </div>

              {filteredProjects.length > 0 && (
                <>
                  <div className="px-2 py-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Project Case Studies
                  </div>
                  {filteredProjects.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        onSelectProject(item.project);
                        onClose();
                      }}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition hover:bg-slate-100 dark:hover:bg-white/10"
                    >
                      <div className="flex items-center gap-2.5">
                        <Code2 className="h-4 w-4 text-cyan-400" />
                        <div>
                          <div className="text-xs font-semibold text-slate-900 dark:text-white">
                            {item.label}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            {item.sub}
                          </div>
                        </div>
                      </div>
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                    </button>
                  ))}
                </>
              )}

              {filteredNav.length > 0 && (
                <>
                  <div className="px-2 py-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Sections
                  </div>
                  {filteredNav.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={onClose}
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10"
                    >
                      <span className="flex items-center gap-2.5">
                        <Terminal className="h-3.5 w-3.5 text-indigo-400" />
                        {item.label}
                      </span>
                      <span className="font-mono text-[10px] text-slate-400">{item.href}</span>
                    </a>
                  ))}
                </>
              )}

              {filteredNav.length === 0 && filteredProjects.length === 0 && (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <Mail className="mb-2 h-5 w-5 text-slate-400" />
                  <p className="text-xs text-slate-500">No matching commands for &ldquo;{query}&rdquo;</p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
