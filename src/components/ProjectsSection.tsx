import ProjectCard from './ProjectCard';
import { projectsData } from '../data/projects';

function ProjectsSection() {
  return (
    <section id="proyectos" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-100 mb-4">Proyectos</h2>
        <p className="text-lg text-gray-400">
          Explora nuestra colección de proyectos de análisis de datos
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {projectsData.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

export default ProjectsSection;
