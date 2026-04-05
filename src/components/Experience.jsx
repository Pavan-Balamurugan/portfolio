import { motion } from "framer-motion";
import { FiAward } from "react-icons/fi";
import { experience, leadership } from "../data/content";
import CountUp from "./CountUp";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-white mb-2">Experience</h2>
          <div className="w-12 h-1 bg-accent rounded-full mb-12" />
        </motion.div>

        {/* Stats banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-12"
        >
          <div className="rounded-xl border border-white/5 bg-surface p-5 text-center">
            <div className="text-2xl sm:text-3xl font-bold text-accent font-mono">
              <CountUp end="93" suffix="%" />
            </div>
            <p className="text-xs text-neutral-500 mt-1">Model Accuracy</p>
          </div>
          <div className="rounded-xl border border-white/5 bg-surface p-5 text-center">
            <div className="text-2xl sm:text-3xl font-bold text-accent font-mono">
              <CountUp end="9" suffix="MB" />
            </div>
            <p className="text-xs text-neutral-500 mt-1">Optimized Architecture</p>
          </div>
          <div className="rounded-xl border border-white/5 bg-surface p-5 text-center col-span-2 sm:col-span-1">
            <div className="text-2xl sm:text-3xl font-bold text-accent font-mono">
              <CountUp end="100" suffix="+" />
            </div>
            <p className="text-xs text-neutral-500 mt-1">Event Participants Led</p>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-accent/50 via-accent/20 to-transparent hidden sm:block" />

          {experience.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative sm:pl-16 mb-12"
            >
              {/* Timeline dot */}
              <div className="absolute left-4 top-2 w-5 h-5 rounded-full border-2 border-accent bg-[#0a0a0a] hidden sm:flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-accent" />
              </div>

              <div className="rounded-2xl border border-white/5 bg-surface p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    <p className="text-accent font-medium mt-1">{exp.company}</p>
                  </div>
                  <span className="text-sm text-neutral-500 font-mono whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-3 mb-6">
                  {exp.points.map((point, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-3 text-sm text-neutral-400"
                    >
                      <span className="text-accent mt-0.5 shrink-0">&#9656;</span>
                      {point}
                    </li>
                  ))}
                </ul>

                {/* Paper highlight */}
                {exp.highlight && (
                  <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-accent/5 border border-accent/10">
                    <FiAward size={20} className="text-accent shrink-0" />
                    <span className="text-sm font-medium text-accent">
                      {exp.highlight}
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}

          {/* Leadership */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative sm:pl-16"
          >
            <div className="absolute left-4 top-2 w-5 h-5 rounded-full border-2 border-white/20 bg-[#0a0a0a] hidden sm:flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-white/30" />
            </div>

            <div className="rounded-2xl border border-white/5 bg-surface p-6 sm:p-8">
              <h3 className="text-lg font-bold text-white mb-1">
                {leadership.role}
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                {leadership.description}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
