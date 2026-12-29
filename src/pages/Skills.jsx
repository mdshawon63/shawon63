import { motion } from "framer-motion";
import SectionReveal from "../components/SectionReveal";
import {
  FaPalette,
  FaServer,
  FaDatabase,
  FaTools,
  FaRobot,
  FaChartLine,
} from "react-icons/fa";

const skillCategories = [
  {
    title: "Backend Development",
    icon: <FaServer />,
    description: "Building reliable APIs, authentication, and server-side applications.",
    skills: [
      { name: "Python", level: 90 },
      { name: "Django", level: 88 },
      { name: "Django REST Framework", level: 88 },
      { name: "REST API", level: 88 },
      { name: "JWT", level: 82 },
      { name: "Token Authentication", level: 82 },
    ],
  },
  {
    title: "Database",
    icon: <FaDatabase />,
    description: "Working with relational databases and queries.",
    skills: [
      { name: "PostgreSQL", level: 88 },
      { name: "SQL", level: 86 },
      { name: "MySQL", level: 82 },
      { name: "MariaDB", level: 78 },
    ],
  },
  {
    title: "Data Analysis",
    icon: <FaChartLine />,
    description: "Working with Python libraries for data processing and analysis.",
    skills: [
      { name: "NumPy", level: 75 },
      { name: "Pandas", level: 75 },
    ],
  },
  {
    title: "AI & Automation",
    icon: <FaRobot />,
    description: "Using AI tools to improve productivity and build smarter features.",
    skills: [
      { name: "AI Tools", level: 82 },
      { name: "AI Integration", level: 80 },
      { name: "Prompt Engineering", level: 82 },
      { name: "Automation Workflows", level: 78 },
    ],
  },
  {
    title: "Frontend Development",
    icon: <FaPalette />,
    description: "Building responsive and modern user interfaces.",
    skills: [
      { name: "React JS", level: 90 },
      { name: "JavaScript", level: 88 },
      { name: "HTML5", level: 92 },
      { name: "CSS3", level: 92 },
      { name: "Tailwind CSS", level: 90 },
      { name: "Bootstrap", level: 85 },
    ],
  },
  {
    title: "Tools & Workflow",
    icon: <FaTools />,
    description: "Daily tools I use to build, test, document, and ship projects.",
    skills: [
      { name: "Git", level: 88 },
      { name: "GitHub", level: 88 },
      { name: "VS Code", level: 92 },
      { name: "Postman", level: 86 },
      { name: "Antigravity IDE", level: 80 },
    ],
  },
  {
    title: "Others",
    icon: <FaTools />,
    description: "Deployment platforms and supporting technical skills.",
    skills: [
      { name: "Vercel", level: 82 },
      { name: "Render", level: 82 },
      { name: "Neon", level: 80 },
      { name: "API Documentation", level: 85 },
    ],
  },
];

const Skills = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      <SectionReveal>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          My <span className="text-indigo-400">Skills</span>
        </h2>
        <p className="text-slate-400 text-center max-w-2xl mx-auto mb-14">
          A complete overview of the technologies, tools, and skills I use to
          build modern, secure, and AI-powered web applications.
        </p>
      </SectionReveal>

      <div className="space-y-10">
        {skillCategories.map((cat, i) => (
          <SectionReveal key={cat.title} delay={i * 0.1}>
            <div className="bg-slate-800 rounded-2xl p-6 md:p-8 border border-slate-700 hover:border-indigo-500/70 transition-all duration-300">
              <div className="flex items-start gap-4 mb-6">
                <span className="text-4xl text-indigo-400">{cat.icon}</span>
                <div>
                  <h3 className="text-2xl font-semibold text-indigo-400">
                    {cat.title}
                  </h3>
                  <p className="text-slate-400 text-sm mt-1">
                    {cat.description}
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-x-8 gap-y-5">
                {cat.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-white text-sm md:text-base">
                        {skill.name}
                      </span>
                      <span className="text-indigo-400 font-semibold text-sm">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full"
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>
        ))}
      </div>

      <SectionReveal delay={0.2}>
        <div className="mt-14 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/40 rounded-2xl p-6 md:p-8">
          <div className="flex items-center gap-3 mb-4">
            <FaRobot className="text-3xl text-indigo-400" />
            <h3 className="text-2xl font-semibold text-indigo-400">
              Currently Exploring AI
            </h3>
          </div>
          <p className="text-slate-300 leading-relaxed">
            I'm actively working with AI tools and AI-powered features to build
            smarter web applications — including AI chat integration, smart
            form filling, content generation, and automation of repetitive
            development workflows. My goal is to combine full stack
            development with AI to deliver more valuable products.
          </p>
        </div>
      </SectionReveal>

      <SectionReveal delay={0.3}>
        <p className="text-center text-slate-500 text-sm mt-10">
          Always learning. Always building.
        </p>
      </SectionReveal>
    </section>
  );
};

export default Skills;