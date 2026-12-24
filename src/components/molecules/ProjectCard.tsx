import { Link } from "react-router";
import type { Project } from "../../data/projects";

function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      to={`/project/${project.id}`}
      className="group flex flex-col rounded-xl overflow-hidden bg-white border border-gray-200 shadow-sm hover:shadow-md transition text-left"
    >
      <div className="h-44 w-full overflow-hidden bg-gray-50 border-b border-gray-200 flex items-center justify-center">
        {project.img ? (
          <img
            src={project.img}
            alt=""
            loading="lazy"
            className={`w-full h-full transition-transform duration-300 group-hover:scale-105 ${project.imgFit === "contain" ? "object-contain p-3" : "object-cover"}`}
          />
        ) : (
          <pre className="text-xs text-gray-600 leading-relaxed">{"reset_handler()\n  -> copy .data\n  -> clear .bss\n  -> main()"}</pre>
        )}
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-lg font-semibold text-gray-900">{project.title}</h3>
        {project.inProgress && <p className="text-xs font-semibold text-amber-700 mt-1">In progress</p>}
        <p className="mt-1 text-sm font-normal text-gray-600 flex-1">{project.summary}</p>
        <p className="mt-3 text-xs font-normal text-gray-500">{project.tags.join(" · ")}</p>
      </div>
    </Link>
  );
}

export default ProjectCard;
