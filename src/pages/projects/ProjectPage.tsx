import DefinitionTooltip from "../../components/atoms/DefinitionTooltip";
import ProjectCard from "../../components/molecules/ProjectCard";
import { projects } from "../../data/projects";

function ProjectPage() {
  const featured = projects.filter((project) => project.featured);
  const others = projects.filter((project) => !project.featured);

  return (
    <div className="mt-14 sm:mt-16 px-2 sm:px-4">
      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold">Projects</h1>
      <h2 className="mt-8 text-left text-lg sm:text-xl lg:text-2xl font-semibold">Firmware and hardware</h2>
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
        {featured.map((project) => <ProjectCard key={project.id} project={project} />)}
      </div>
      <h2 className="mt-14 text-left text-lg sm:text-xl lg:text-2xl font-semibold">Hackathons and web</h2>
      <p className="mt-1 text-left text-sm sm:text-base">
        The{" "}
        <DefinitionTooltip
          term="rice cooker method"
          definition="When you cook your rice with frozen veggies, discount meat, and your sacrificed taste buds, for optimized nutrition."
        />{" "}
        helped me make these.
      </p>
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {others.map((project) => <ProjectCard key={project.id} project={project} />)}
      </div>
    </div>
  );
}

export default ProjectPage;
