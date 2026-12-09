import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sentNotice, setSentNotice] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(subject.trim() || `Portfolio Inquiry from ${name || 'Visitor'}`);
    const mailBody = encodeURIComponent(
      `Hi Maithraa,\n\n${message.trim() || 'I saw your portfolio and would love to connect!'}\n\nBest,\n${name || 'Visitor'}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 3500);
  };

  return (
    <section id="contact" className="px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="grid gap-8 rounded-3xl border border-slate-200 bg-white/85 p-6 backdrop-blur-sm sm:p-10 lg:grid-cols-12 dark:border-white/10 dark:bg-surface/85"
        >
          {/* Left info */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                05 · Let&apos;s Build Together
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                Open for Internships, Hackathons &amp; Tech Projects.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Looking for an enthusiastic AI, Full-Stack, or IoT developer? Reach out directly via email, GitHub, or LinkedIn.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              <button
                onClick={copyEmail}
                className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-left transition hover:border-cyan-400/50 dark:border-white/10 dark:bg-white/[0.03]"
              >
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-cyan-400" />
                  <div>
                    <div className="text-xs font-semibold text-slate-900 dark:text-white">
                      {PROFILE.email}
                    </div>
                    <div className="font-mono text-[10px] text-slate-500">
                      Click to copy personal email
                    </div>
                  </div>
                </div>
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4 text-slate-400" />
                )}
              </button>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-semibold text-slate-800 transition hover:border-cyan-400/50 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200"
                >
                  <span className="flex items-center gap-2">
                    <Github className="h-4 w-4" /> GitHub
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-semibold text-slate-800 transition hover:border-cyan-400/50 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200"
                >
                  <span className="flex items-center gap-2">
                    <Linkedin className="h-4 w-4 text-sky-400" /> LinkedIn
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Quick Composer */}
          <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block font-mono text-xs text-slate-600 dark:text-slate-400">
                  Your Name
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex / Recruiter"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none dark:border-white/10 dark:bg-obsidian/60 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-xs text-slate-600 dark:text-slate-400">
                  Subject
                </label>
                <input
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship / Collaboration"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none dark:border-white/10 dark:bg-obsidian/60 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block font-mono text-xs text-slate-600 dark:text-slate-400">
                Message
              </label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your project, team, or opportunity..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none dark:border-white/10 dark:bg-obsidian/60 dark:text-white"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5"
              >
                <Send className="h-4 w-4" /> Launch Email Draft
              </button>

              {sentNotice && (
                <span className="font-mono text-xs text-emerald-500">
                  Opening your email client for {PROFILE.email}...
                </span>
              )}
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
