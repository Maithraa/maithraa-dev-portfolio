import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  Sparkles,
  X,
} from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolioData';

const FILTERS: ProjectCategory[] = ['All', 'AI & CV', 'Full-Stack Web', 'IoT & Systems'];

const ACCENT_MAP: Record<ProjectItem['accent'], string> = {
  cyan: 'from-cyan-500/20 to-sky-500/5 border-cyan-500/30 text-cyan-600 dark:text-cyan-400',
  indigo: 'from-indigo-500/20 to-violet-500/5 border-indigo-500/30 text-indigo-600 dark:text-indigo-400',
  emerald: 'from-emerald-500/20 to-teal-500/5 border-emerald-500/30 text-emerald-600 dark:text-emerald-400',
  amber: 'from-amber-500/20 to-orange-500/5 border-amber-500/30 text-amber-600 dark:text-amber-400',
  rose: 'from-rose-500/20 to-pink-500/5 border-rose-500/30 text-rose-600 dark:text-rose-400',
};

interface ProjectsShowcaseProps {
  selectedProject: ProjectItem | null;
  onSelectProject: (p: ProjectItem | null) => void;
}

export function ProjectsShowcase({ selectedProject, onSelectProject }: ProjectsShowcaseProps) {
  const [filter, setFilter] = useState<ProjectCategory>('All');

  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
              03 · Shipped Engineering Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Featured Systems &amp; Case Studies
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white/70 p-1.5 backdrop-blur-sm dark:border-white/10 dark:bg-surface/70">
            {FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`relative rounded-xl px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                    active
                      ? 'text-slate-950 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="proj-tab"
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

        {/* Project Cards Grid */}
        <motion.div layout className="grid gap-5 md:grid-cols-2">
          {visibleProjects.map((project, idx) => (
            <motion.article
              layout
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white/85 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:shadow-xl hover:shadow-cyan-950/10 dark:border-white/10 dark:bg-surface/85 ${
                project.featured && idx === 0 && filter === 'All' ? 'md:col-span-2' : ''
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-lg border bg-gradient-to-r px-2.5 py-1 font-mono text-[11px] font-medium ${ACCENT_MAP[project.accent]}`}
                  >
                    <Sparkles className="h-3 w-3" />
                    {project.badge}
                  </span>

                  <span className="font-mono text-[11px] text-slate-400">{project.category}</span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-slate-900 transition-colors group-hover:text-cyan-500 dark:text-white dark:group-hover:text-cyan-400">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {project.subtitle}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.summary}
                </p>

                {/* Key Highlights */}
                <ul className="mt-4 space-y-1.5">
                  {project.highlights.slice(0, 2).map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                {/* Tech Chips */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-slate-200 bg-slate-100/80 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Card Actions */}
                <div className="mt-5 flex items-center justify-between border-t border-slate-200/80 pt-4 dark:border-white/10">
                  <button
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-600 transition hover:text-cyan-400 dark:text-cyan-400"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    View Architecture &amp; Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 font-mono text-xs text-slate-700 transition hover:border-cyan-400/50 hover:text-cyan-500 dark:border-white/10 dark:text-slate-300"
                  >
                    <Github className="h-3.5 w-3.5" /> Code
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>

      {/* Interactive Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onSelectProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-white/15 dark:bg-surface"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs text-cyan-600 dark:text-cyan-400">
                    {selectedProject.badge}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
                    {selectedProject.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {selectedProject.subtitle}
                  </p>
                </div>
                <button
                  onClick={() => onSelectProject(null)}
                  aria-label="Close modal"
                  className="rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:text-slate-900 dark:border-white/10 dark:text-slate-400 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-5 text-sm">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-rose-500">
                    Problem Statement
                  </div>
                  <p className="leading-relaxed text-slate-700 dark:text-slate-300">
                    {selectedProject.problem}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                  <div className="mb-1.5 flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-500">
                    <Cpu className="h-3.5 w-3.5" /> System Architecture
                  </div>
                  <p className="leading-relaxed text-slate-700 dark:text-slate-300">
                    {selectedProject.architecture}
                  </p>
                </div>

                <div>
                  <div className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Key Engineering Highlights
                  </div>
                  <ul className="space-y-2">
                    {selectedProject.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-slate-700 dark:text-slate-300">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end gap-3 border-t border-slate-200 pt-5 dark:border-white/10">
                <button
                  onClick={() => onSelectProject(null)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 dark:border-white/10 dark:text-slate-300"
                >
                  Close
                </button>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-4 py-2 text-xs font-semibold text-slate-950"
                >
                  Open Repository <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
