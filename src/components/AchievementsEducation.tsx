import { motion } from 'framer-motion';
import { Award, Code2, GraduationCap, Lightbulb, Medal, Sparkles, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, AchievementItem, EDUCATION } from '../data/portfolioData';

function renderIcon(icon: AchievementItem['icon']) {
  switch (icon) {
    case 'trophy':
      return <Trophy className="h-4 w-4 text-amber-400" />;
    case 'medal':
      return <Medal className="h-4 w-4 text-cyan-400" />;
    case 'award':
      return <Award className="h-4 w-4 text-emerald-400" />;
    case 'code':
      return <Code2 className="h-4 w-4 text-indigo-400" />;
    case 'lightbulb':
      return <Lightbulb className="h-4 w-4 text-rose-400" />;
    default:
      return <Sparkles className="h-4 w-4 text-cyan-400" />;
  }
}

export function AchievementsEducation() {
  return (
    <section id="achievements" className="px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
            04 · Recognition &amp; Education
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Hackathons, Certifications &amp; Academic Path
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Achievements */}
          <div className="space-y-3 lg:col-span-7">
            {ACHIEVEMENTS.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white/80 p-5 backdrop-blur-sm transition hover:border-cyan-400/50 dark:border-white/10 dark:bg-surface/80"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-white/5">
                  {renderIcon(item.icon)}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <span className="rounded-lg border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] text-cyan-600 dark:text-cyan-300">
                      {item.tag}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Education Timeline */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white/80 p-6 backdrop-blur-sm dark:border-white/10 dark:bg-surface/80">
              <div className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-indigo-500">
                <GraduationCap className="h-4 w-4" /> Academic Timeline
              </div>

              <div className="relative space-y-6 border-l border-slate-200 pl-6 dark:border-white/15">
                {EDUCATION.map((edu) => (
                  <div key={edu.degree} className="relative">
                    <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-cyan-400 bg-white dark:bg-obsidian" />
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                        {edu.period}
                      </span>
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:bg-white/10 dark:text-slate-300">
                        {edu.status}
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                      {edu.degree}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{edu.institution}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {edu.metrics.map((m) => (
                        <span
                          key={m}
                          className="rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-600 dark:text-emerald-300"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
