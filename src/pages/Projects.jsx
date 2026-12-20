import SectionReveal from "../components/SectionReveal";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

const Projects = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      {/* Page title */}
      <SectionReveal>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          My <span className="text-indigo-400">Projects</span>
        </h2>
        <p className="text-slate-400 text-center max-w-2xl mx-auto mb-14">
          A collection of real-world projects I've built using React.js,
          Python, Django, Tailwind CSS, REST APIs, and modern web tools.
        </p>
      </SectionReveal>

      {/* Projects grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>

    </section>
  );
};

export default Projects;