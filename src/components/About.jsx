import { motion } from "framer-motion";
import { about } from "../data/content";
import {
  SiPython, SiJavascript, SiFlask, SiPostgresql, SiRedis, SiSqlite,
  SiMongodb, SiDocker, SiGit, SiTensorflow, SiKeras,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { TbBrandCpp } from "react-icons/tb";
import { VscRocket } from "react-icons/vsc";

const skillIcons = {
  Python: SiPython,
  C: TbBrandCpp,
  Java: FaJava,
  JavaScript: SiJavascript,
  FastAPI: VscRocket,
  Flask: SiFlask,
  PostgreSQL: SiPostgresql,
  Redis: SiRedis,
  SQLite: SiSqlite,
  MongoDB: SiMongodb,
  Docker: SiDocker,
  Git: SiGit,
  Vercel: VscRocket,
  "Deep Learning": SiTensorflow,
  MobileNetV2: SiTensorflow,
  TensorFlow: SiTensorflow,
  Keras: SiKeras,
  Microservices: VscRocket,
  "System Design": VscRocket,
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-white mb-2">About Me</h2>
          <div className="w-12 h-1 bg-accent rounded-full mb-12" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-5"
          >
            {about.bio.map((paragraph, i) => (
              <p key={i} className="text-neutral-400 leading-relaxed text-[15px]">
                {paragraph}
              </p>
            ))}
          </motion.div>

          {/* Skills grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-6"
          >
            {Object.entries(about.skills).map(([category, skills]) => (
              <motion.div key={category} variants={itemVariants}>
                <h3 className="text-xs uppercase tracking-widest text-neutral-500 mb-3">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => {
                    const Icon = skillIcons[skill];
                    return (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg bg-white/5 border border-white/5 text-neutral-300 hover:border-accent/30 hover:text-accent transition-all duration-200"
                      >
                        {Icon && <Icon size={14} className="text-accent/70" />}
                        {skill}
                      </span>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
