import { useState } from 'react';
import { motion } from 'framer-motion';
import { SKILLS, SkillItem } from '../data/portfolioData';

const CATEGORIES: Array<'All' | SkillItem['category']> = [
  'All',
  'Languages',
  'AI & CV',
  'Frontend',
  'Backend & DB',
  'IoT & Tooling',
];

export function SkillsMatrix() {
  const [selected, setSelected] = useState<'All' | SkillItem['category']>('All');

  const filtered =
    selected === 'All' ? SKILLS : SKILLS.filter((skill) => skill.category === selected);

  return (
    <section id="skills" className="px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
              02 · Tech Stack Matrix
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Proven in production &amp; hackathon builds.
            </h2>
          </div>

          {/* Interactive category pills */}
          <div className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white/70 p-1.5 backdrop-blur-sm dark:border-white/10 dark:bg-surface/70">
            {CATEGORIES.map((cat) => {
              const active = selected === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelected(cat)}
                  className={`relative rounded-xl px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                    active
                      ? 'text-slate-950 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skill-tab"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-cyan-400/25 dark:bg-cyan-400/20"
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((skill) => (
            <motion.div
              layout
              key={skill.name}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.22 }}
              className="group rounded-2xl border border-slate-200 bg-white/80 p-4 backdrop-blur-sm transition hover:border-cyan-400/50 dark:border-white/10 dark:bg-surface/80"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display text-base font-semibold text-slate-900 group-hover:text-cyan-500 dark:text-white dark:group-hover:text-cyan-400">
                  {skill.name}
                </h3>
                <span className="rounded-lg border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
                  {skill.category}
                </span>
              </div>
              <p className="mt-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                Applied in: <span className="text-slate-700 dark:text-slate-200">{skill.context}</span>
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
