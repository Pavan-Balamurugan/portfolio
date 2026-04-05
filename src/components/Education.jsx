import { motion } from "framer-motion";
import { FiStar } from "react-icons/fi";
import { education, certifications } from "../data/content";
import CountUp from "./CountUp";

function EducationCard({ item, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className={`relative rounded-2xl border p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 ${
        item.premium
          ? "border-accent/30 bg-gradient-to-br from-accent/5 to-transparent hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10"
          : "border-white/5 bg-surface hover:border-white/10"
      }`}
    >
      {/* Premium badge for IIT Madras */}
      {item.premium && (
        <div className="absolute -top-3 right-6 flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent text-black text-xs font-bold">
          <FiStar size={12} />
          IIT Madras
        </div>
      )}

      <div className="flex flex-col h-full">
        <p className="text-xs font-mono text-neutral-500 mb-3">{item.period}</p>
        <h3 className="text-lg font-bold text-white mb-1">{item.degree}</h3>
        <p className={`text-sm mb-3 ${item.premium ? "text-accent" : "text-neutral-400"}`}>
          {item.institution}
        </p>
        <p className="text-sm text-neutral-500 mt-auto">
          {item.detail.startsWith("CGPA") ? (
            <>CGPA: <span className="text-accent font-mono font-semibold"><CountUp end="8.04" decimals={2} /></span></>
          ) : (
            item.detail
          )}
        </p>
      </div>
    </motion.div>
  );
}

export default function Education() {
  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-white mb-2">Education</h2>
          <div className="w-12 h-1 bg-accent rounded-full mb-12" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {education.map((item, i) => (
            <EducationCard key={item.institution} item={item} index={i} />
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="text-xs uppercase tracking-widest text-neutral-500 mb-4">
            Certifications & Presentations
          </h3>
          <div className="flex flex-wrap gap-3">
            {certifications.map((cert) => (
              <span
                key={cert}
                className="px-4 py-2 text-sm rounded-lg bg-white/5 border border-white/5 text-neutral-300"
              >
                {cert}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
