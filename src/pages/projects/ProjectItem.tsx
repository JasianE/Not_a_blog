import { Link, useParams } from "react-router";
import { projects } from "../../data/projects";

function ProjectItem() {
  const { projectKey } = useParams();
  const project = projects.find((item) => item.id === Number(projectKey));

  if (!project) {
    return (
      <div className="mt-24 px-4">
        <h1 className="text-2xl font-semibold">Project not found</h1>
        <Link to="/projects" className="mt-4 inline-block text-blue-700! underline!">See all projects</Link>
      </div>
    );
  }

  return (
    <article className="mt-16 sm:mt-20 px-4 max-w-2xl mx-auto text-left">
      <Link to="/projects" className="text-sm text-blue-700! underline!">All projects</Link>
      <h1 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-semibold">{project.title}</h1>
      {project.inProgress && <p className="mt-2 text-sm font-semibold text-amber-700">In progress</p>}
      <p className="mt-2 text-sm text-gray-500">{project.tags.join(" · ")}</p>
      <p className="mt-4 text-base sm:text-lg">{project.summary}</p>
      {project.img && (
        <img src={project.img} alt={project.title} className="mt-6 w-full max-h-[28rem] object-contain rounded-xl border border-gray-200 bg-white" />
      )}
      <ul className="mt-6 list-disc pl-5 space-y-2 text-sm sm:text-base">
        {project.details.map((detail) => <li key={detail}>{detail}</li>)}
      </ul>
      {project.extraImg && (
        <img src={project.extraImg} alt={project.extraImgAlt} className="mt-6 w-full max-h-[28rem] object-contain rounded-xl border border-gray-200 bg-white p-3" />
      )}
      {project.link && (
        <a href={project.link} target="_blank" rel="noreferrer" className="mt-8 inline-block text-blue-700! underline!">{project.linkLabel}</a>
      )}
    </article>
  );
}

export default ProjectItem;
