import { motion } from "framer-motion";
import { FiMail, FiGithub, FiLinkedin, FiMapPin } from "react-icons/fi";
import { personal } from "../data/content";

const links = [
  { icon: FiMail, label: "Email", href: `mailto:${personal.email}`, text: personal.email },
  { icon: FiGithub, label: "GitHub", href: personal.github, text: "Pavan-Balamurugan" },
  { icon: FiLinkedin, label: "LinkedIn", href: personal.linkedin, text: "pavan-b" },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-white mb-2">Get In Touch</h2>
          <div className="w-12 h-1 bg-accent rounded-full mb-6 mx-auto" />
          <p className="text-neutral-400 mb-12 text-lg">
            Let's build something that matters.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          {links.map(({ icon: Icon, label, href, text }) => (
            <a
              key={label}
              href={href}
              target={label !== "Email" ? "_blank" : undefined}
              rel={label !== "Email" ? "noopener noreferrer" : undefined}
              className="flex items-center gap-3 px-6 py-4 rounded-xl border border-white/5 bg-surface hover:border-accent/20 hover:bg-accent/5 transition-all duration-200 group w-full sm:w-auto"
            >
              <Icon size={20} className="text-neutral-500 group-hover:text-accent transition-colors" />
              <div className="text-left">
                <p className="text-xs text-neutral-500">{label}</p>
                <p className="text-sm text-neutral-300 group-hover:text-white transition-colors">
                  {text}
                </p>
              </div>
            </a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 flex items-center justify-center gap-2 text-neutral-600 text-sm"
        >
          <FiMapPin size={14} />
          {personal.location}
        </motion.div>
      </div>
    </section>
  );
}
