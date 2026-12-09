import { useEffect, useState } from 'react';
import { Command, Menu, Moon, Sun, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  dark: boolean;
  toggleTheme: () => void;
  openCommandPalette: () => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Stack' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Milestones' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ dark, toggleTheme, openCommandPalette }: NavbarProps) {
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const offsets = NAV_LINKS.map((link) => {
        const el = document.getElementById(link.id);
        if (!el) return { id: link.id, top: Infinity };
        return { id: link.id, top: Math.abs(el.getBoundingClientRect().top - 140) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActive(offsets[0].id);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-300 ${
          scrolled
            ? 'border-slate-200/80 bg-white/80 shadow-lg shadow-slate-900/5 backdrop-blur-xl dark:border-white/10 dark:bg-surface/80 dark:shadow-cyan-950/20'
            : 'border-slate-200/50 bg-white/55 backdrop-blur-md dark:border-white/10 dark:bg-surface/50'
        }`}
      >
        {/* Brand */}
        <a href="#home" className="group flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-indigo-500 font-display text-sm font-bold text-slate-950 shadow-sm transition-transform group-hover:scale-105">
            M
          </span>
          <div className="leading-tight">
            <span className="block font-display text-sm font-bold tracking-tight text-slate-900 dark:text-white">
              Maithraa.N
            </span>
            <span className="hidden font-mono text-[10px] text-cyan-600 dark:text-cyan-400 sm:block">
              B.Tech IT · KEC
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative rounded-xl px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'text-slate-950 dark:text-white'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-slate-200/80 dark:bg-white/10"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={openCommandPalette}
            className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-100/70 px-2.5 py-1.5 font-mono text-xs text-slate-600 transition hover:border-cyan-400/50 hover:text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-white sm:inline-flex"
            title="Open Command Palette (Ctrl+K)"
          >
            <Command className="h-3.5 w-3.5 text-cyan-500" />
            <span>Quick Nav</span>
            <kbd className="rounded bg-white px-1.5 py-0.5 text-[10px] text-slate-500 shadow-sm dark:bg-obsidian dark:text-slate-400">
              Ctrl K
            </kbd>
          </button>

          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-slate-100/70 text-slate-700 transition hover:border-cyan-400/50 hover:text-cyan-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-cyan-400"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle mobile menu"
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-slate-100/70 text-slate-700 md:hidden dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mx-auto mt-2 max-w-6xl rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-xl backdrop-blur-xl md:hidden dark:border-white/10 dark:bg-surface/95"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <button
              onClick={() => {
                setMobileOpen(false);
                openCommandPalette();
              }}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 py-2 font-mono text-xs text-cyan-600 dark:text-cyan-300"
            >
              <Command className="h-3.5 w-3.5" /> Open Command Palette
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
