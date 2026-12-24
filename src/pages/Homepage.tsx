import { Link } from "react-router";
import jun from "../assets/jun.jpg";
import ProjectCard from "../components/molecules/ProjectCard";
import { projects } from "../data/projects";

const experience = [
  {
    role: "Embedded Software Engineer in Test",
    place: "onsemi",
    dates: "Sep 2026 to Dec 2026",
    text: "Built test firmware, a Jenkins hardware-in-the-loop pipeline, and Python tools for testing motor-control chips.",
  },
  {
    role: "Embedded Systems Developer",
    place: "Waterloo Aerial Robotics Group (WARG)",
    dates: "Sep 2025 to present",
    text: "Writing sensor drivers and designing power boards for a custom quadcopter.",
  },
  {
    role: "Full Stack Developer",
    place: "University of Waterloo, Systems Team",
    dates: "Jan 2026 to Apr 2026",
    text: "Built and automated CI/CD pipelines with GitHub Actions.",
  },
];

const linkClass = "text-blue-700! underline! underline-offset-4";

function Homepage() {
  return (
    <div className="mt-16 sm:mt-20 px-2 sm:px-4">
      <img src={jun} alt="Jun Li" className="h-24 sm:h-28 lg:h-32 w-24 sm:w-28 lg:w-32 rounded-full object-cover border-4 border-white shadow-lg mx-auto block" />
      <h1 className="font-semibold text-2xl sm:text-3xl lg:text-4xl mt-4">Hi, I'm Jun!</h1>
      三三ᕕ( ᐛ )ᕗ
      <p className="mt-6 text-base sm:text-lg max-w-2xl mx-auto">
        I'm a Computer Engineering student at UWaterloo who writes firmware, tests it on real hardware, and designs boards. Looking for Summer 2027 embedded internships!
      </p>
      <p className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm sm:text-base">
        <a className={linkClass} href="mailto:j2978li@uwaterloo.ca">Email</a>
        <a className={linkClass} href="https://www.linkedin.com/in/jun-li4/" target="_blank" rel="noreferrer">LinkedIn</a>
        <a className={linkClass} href="https://github.com/JasianE" target="_blank" rel="noreferrer">GitHub</a>
      </p>

      <h2 className="mt-12 sm:mt-16 text-left text-xl sm:text-2xl lg:text-3xl font-semibold">Experience</h2>
      <div className="mt-4 text-left">
        {experience.map((job) => (
          <div key={job.place} className="py-4 border-t border-gray-200 sm:flex sm:gap-8">
            <p className="text-sm text-gray-500 sm:w-44 shrink-0 sm:pt-0.5">{job.dates}</p>
            <div>
              <h3 className="font-semibold text-base sm:text-lg">{job.role}</h3>
              <p className="text-sm sm:text-base text-gray-600">{job.place}</p>
              <p className="mt-1 text-sm sm:text-base">{job.text}</p>
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-12 sm:mt-16 text-left text-xl sm:text-2xl lg:text-3xl font-semibold">Firmware and hardware</h2>
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
        {projects.filter((project) => project.featured).map((project) => <ProjectCard key={project.id} project={project} />)}
      </div>
      <p className="mt-8"><Link to="/projects" className={linkClass}>See all projects</Link></p>
      <p className="mt-10 text-sm sm:text-base">Thanks for visiting!</p>
    </div>
  );
}

export default Homepage;
