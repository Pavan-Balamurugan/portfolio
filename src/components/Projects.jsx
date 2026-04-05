import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiGithub, FiChevronRight } from "react-icons/fi";
import { projects } from "../data/content";

function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="group relative"
    >
      {/* Gradient border glow — visible on hover */}
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-accent/0 via-accent/0 to-accent/0 group-hover:from-accent/40 group-hover:via-accent/10 group-hover:to-accent/40 transition-all duration-500 opacity-0 group-hover:opacity-100 animate-[shimmer_3s_ease-in-out_infinite]" />

      <div
        onClick={() => setExpanded(!expanded)}
        className="relative rounded-2xl border border-white/5 bg-surface p-6 sm:p-8 cursor-pointer transition-all duration-300 hover:shadow-xl hover:shadow-accent/5 hover:-translate-y-1"
      >
        {/* Inner glow overlay */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-xl font-bold text-white group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <span
                  className={`px-2.5 py-0.5 text-xs rounded-full font-medium ${
                    project.status === "Completed"
                      ? "bg-green-500/10 text-green-400 border border-green-500/20"
                      : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                  }`}
                >
                  {project.status}
                </span>
              </div>
              <span className="text-xs uppercase tracking-widest text-accent/70 font-medium">
                {project.tag}
              </span>
            </div>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="p-2 rounded-lg text-neutral-500 hover:text-accent hover:bg-accent/10 transition-all"
            >
              <FiGithub size={18} />
            </a>
          </div>

          {/* Stack pills */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 text-xs rounded-md bg-accent/10 text-accent border border-accent/10 font-mono"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Description */}
          <p className="text-neutral-400 text-sm leading-relaxed mb-4">
            {project.description}
          </p>

          {/* Expand toggle */}
          <button className="flex items-center gap-1 text-xs text-neutral-500 hover:text-accent transition-colors">
            <FiChevronRight
              size={14}
              className={`transition-transform duration-200 ${expanded ? "rotate-90" : ""}`}
            />
            {expanded ? "Less" : "Key highlights"}
          </button>

          {/* Expanded highlights */}
          <AnimatePresence>
            {expanded && (
              <motion.ul
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-4 space-y-2 overflow-hidden"
              >
                {project.highlights.map((h, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-neutral-400"
                  >
                    <span className="text-accent mt-1 shrink-0">&#9656;</span>
                    {h}
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-white mb-2">Projects</h2>
          <div className="w-12 h-1 bg-accent rounded-full mb-4" />
          <p className="text-neutral-500 text-sm mb-12">
            Systems I've built — each one a deliberate architectural decision.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
