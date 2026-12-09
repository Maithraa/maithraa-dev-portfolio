import { motion } from 'framer-motion';
import { Code2, Cpu, GraduationCap, Layers, TrendingUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function BentoAbout() {
  return (
    <section id="about" className="px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
              01 · Engineering Identity
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Built for real-world impact, not toy demos.
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">
            Combining strong CS fundamentals with practical AI, Computer Vision, Full-Stack Web, and IoT engineering.
          </p>
        </div>

        {/* Stat Strip */}
        <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {PROFILE.stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="rounded-2xl border border-slate-200 bg-white/80 p-5 backdrop-blur-sm dark:border-white/10 dark:bg-surface/80"
            >
              <div className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                {stat.label}
              </div>
              <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">{stat.sub}</div>
            </motion.div>
          ))}
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid gap-4 md:grid-cols-12">
          {/* Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            className="rounded-2xl border border-slate-200 bg-white/80 p-6 backdrop-blur-sm md:col-span-7 dark:border-white/10 dark:bg-surface/80"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-lg bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-600 dark:text-cyan-400">
              <Layers className="h-3.5 w-3.5" /> Engineering Philosophy
            </div>
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              From fraud risk engines to bilingual retail CV &amp; ESP32 health hardware.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              I&apos;m pursuing my <strong className="text-slate-900 dark:text-white">B.Tech in Information Technology</strong>{' '}
              at Kongu Engineering College. Rather than staying inside isolated tutorials, I build end-to-end systems—pairing
              Python ML pipelines, YOLOv8 computer vision, React/Flask dashboards, Java JDBC databases, and ESP32 IoT sensors
              to solve tangible human and enterprise workflows.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {['Explainable AI (XAI)', 'Privacy-First Computer Vision', 'Full-Stack Architecture', 'IoT Prototyping'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-slate-200 bg-slate-100/80 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </motion.div>

          {/* Academic Trajectory Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ delay: 0.08 }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white/80 p-6 backdrop-blur-sm md:col-span-5 dark:border-white/10 dark:bg-surface/80"
          >
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-lg bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                  <GraduationCap className="h-3.5 w-3.5" /> Academic Trajectory
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-emerald-500">
                  <TrendingUp className="h-3.5 w-3.5" /> +0.31 CGPA
                </span>
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Kongu Engineering College
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                B.Tech Information Technology · 2025 – 2029
              </p>
            </div>

            <div className="mt-5 space-y-3">
              <div>
                <div className="mb-1 flex justify-between font-mono text-xs">
                  <span className="text-slate-600 dark:text-slate-300">Semester 1</span>
                  <span className="font-semibold text-slate-900 dark:text-white">8.27 / 10</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                  <div className="h-full w-[82.7%] rounded-full bg-indigo-400" />
                </div>
              </div>
              <div>
                <div className="mb-1 flex justify-between font-mono text-xs">
                  <span className="text-slate-600 dark:text-slate-300">Semester 2</span>
                  <span className="font-semibold text-emerald-500">8.58 / 10</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                  <div className="h-full w-[85.8%] rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Competitive Coding Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            className="rounded-2xl border border-slate-200 bg-white/80 p-6 backdrop-blur-sm md:col-span-6 dark:border-white/10 dark:bg-surface/80"
          >
            <div className="mb-3 inline-flex items-center gap-2 rounded-lg bg-indigo-500/10 px-3 py-1 font-mono text-xs text-indigo-600 dark:text-indigo-400">
              <Code2 className="h-3.5 w-3.5" /> Algorithmic Foundation
            </div>
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              250+ Problems Solved on CodeChef
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Regular practice in C, Python, and Java across arrays, linked lists, searching, sorting, and time-complexity optimization.
            </p>
          </motion.div>

          {/* Hardware + UX Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ delay: 0.08 }}
            className="rounded-2xl border border-slate-200 bg-white/80 p-6 backdrop-blur-sm md:col-span-6 dark:border-white/10 dark:bg-surface/80"
          >
            <div className="mb-3 inline-flex items-center gap-2 rounded-lg bg-amber-500/10 px-3 py-1 font-mono text-xs text-amber-600 dark:text-amber-400">
              <Cpu className="h-3.5 w-3.5" /> Beyond Pure Web
            </div>
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Human-Centered Design &amp; Embedded IoT
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Scored 93% in NPTEL Human-Computer Interaction and engineered ESP32 + OLED healthcare hardware with SafeDose AI.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
