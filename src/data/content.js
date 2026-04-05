export const personal = {
  name: "Pavan Balamurugan",
  roles: ["Backend Engineer", "ML Researcher", "Systems Thinker", "IIT Madras DS Student"],
  tagline: "I build production-grade backend systems and deploy ML models that actually work.",
  location: "Madurai, Tamil Nadu, India",
  email: "pavanbalamurugan2005@gmail.com",
  github: "https://github.com/Pavan-Balamurugan",
  linkedin: "https://www.linkedin.com/in/pavan-b-42b132314",
};

export const about = {
  bio: [
    "I'm a 3rd-year Computer Science student at Thiagarajar College of Engineering, simultaneously pursuing a BS in Data Science from IIT Madras. I think in systems — I care about why architectural decisions are made, not just how to implement them.",
    "I published a research paper at ICONSCept 2025 from a research internship at NIT Trichy, where I built a deep learning model with 93% accuracy. I'm backend-first, Python-obsessed, and currently building production-grade systems as part of my placement prep.",
    "My goal: join a high-impact product company and eventually build things that matter at scale.",
  ],
  skills: {
    Languages: ["Python", "C", "Java", "JavaScript"],
    Backend: ["FastAPI", "Flask"],
    Databases: ["PostgreSQL", "Redis", "SQLite", "MongoDB"],
    Tools: ["Docker", "Git", "Vercel"],
    "ML / AI": ["Deep Learning", "MobileNetV2", "TensorFlow", "Keras"],
    Learning: ["Microservices", "System Design"],
  },
};

export const projects = [
  {
    title: "TCE Placement Portal",
    tag: "Backend System",
    stack: ["Python", "Flask", "SQLite", "Jinja2"],
    description:
      "Role-based placement management system with three user roles — student, company, and admin. Built with structured database schema, server-side validation, authentication, drive lifecycle management, and controlled application workflows. A production-grade system, not a tutorial project.",
    status: "Completed",
    github: "https://github.com/Pavan-Balamurugan",
    highlights: [
      "Role-based access control for 3 user types",
      "Drive lifecycle management & application workflows",
      "Server-side validation & session auth",
    ],
  },
  {
    title: "Job Board REST API",
    tag: "Backend \u00b7 DevOps",
    stack: ["FastAPI", "PostgreSQL", "Redis", "JWT", "Docker"],
    description:
      "A fully containerized REST API backend for a job board platform. Implements JWT authentication, Redis caching for high-read endpoints, rate limiting, and pagination. Deployed on Railway. Built to demonstrate system design decisions — why FastAPI over Flask, why Redis, how to scale.",
    status: "In Progress",
    github: "https://github.com/Pavan-Balamurugan",
    highlights: [
      "JWT auth with refresh token rotation",
      "Redis caching & rate limiting",
      "Fully containerized with Docker Compose",
    ],
  },
  {
    title: "Malware Classifier System",
    tag: "ML Engineering",
    stack: ["Python", "MobileNetV2-SE", "FastAPI", "Docker"],
    description:
      "Extended NIT Trichy research internship work into a deployable system. The deep learning model (93% accuracy, 9MB optimized architecture) is wrapped in a FastAPI endpoint and containerized with Docker. Bridges the gap between ML research and engineering deployment.",
    status: "In Progress",
    github: "https://github.com/Pavan-Balamurugan",
    highlights: [
      "93% accuracy with compact 9MB model",
      "MobileNetV2 + Squeeze-Excitation hybrid",
      "FastAPI serving endpoint, Dockerized",
    ],
  },
];

export const experience = [
  {
    role: "Research Intern",
    company: "National Institute of Technology, Trichy",
    period: "May 2025 \u2013 Jun 2025",
    points: [
      "Built MobileNetV2-SE hybrid deep learning model for malware image classification",
      "Achieved 93% validation accuracy with a compact, optimized 9MB architecture",
      "Co-authored research paper presented at ICONSCept 2025",
    ],
    highlight: "Paper published at ICONSCept 2025",
  },
];

export const education = [
  {
    institution: "Thiagarajar College of Engineering",
    degree: "B.E. Computer Science",
    period: "2023 \u2013 2027",
    detail: "CGPA: 8.04",
    premium: false,
  },
  {
    institution: "IIT Madras",
    degree: "BS in Data Science",
    period: "Ongoing",
    detail: "Foundation level completed",
    premium: true,
  },
  {
    institution: "The TVS School, Madurai",
    degree: "Higher Secondary",
    period: "Completed",
    detail: "Score: 94.67%",
    premium: false,
  },
];

export const certifications = [
  "Foundation Level — BS in Data Science, IIT Madras",
  "Conference Presentation — ICONSCept 2025",
];

export const leadership = {
  role: "Joint Secretary, AR/VR Club",
  description:
    "Led initiatives, conducted AR game development workshop, coordinated technical events for 100+ participants.",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
