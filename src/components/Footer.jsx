import { FiGithub } from "react-icons/fi";
import { personal } from "../data/content";

export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-neutral-600">
          Built by{" "}
          <span className="text-neutral-400">{personal.name}</span>{" "}
          &copy; {new Date().getFullYear()}
        </p>
        <a
          href={personal.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-neutral-600 hover:text-accent transition-colors"
        >
          <FiGithub size={18} />
        </a>
      </div>
    </footer>
  );
}
