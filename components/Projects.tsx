const projects = [
  {
    title: "AI-Powered ATS Resume Analyzer",
    tech: "Node.js • Express.js • MongoDB",
    description:
      "Developed an AI-powered resume analysis platform that extracts data from PDF resumes, matches profiles against job descriptions, calculates ATS compatibility scores, and identifies skill gaps.",
    github:"https://github.com/Shreya-Singh14/resume-optimizer"
  },
  {
    title: "JWT Authentication & RBAC System",
    tech: "JAVA • Spring Boot • JWT • Azure SQL",
    description:
      "Designed and implemented secure authentication using JWT tokens, role-based access control (RBAC), token validation, and protected APIs for multi-role enterprise applications.",
  },
  {
    title: "CSPDCL Solar Portal",
    tech: "Node.js • Azure SQL • REST APIs",
    description:
      "Developed and maintained backend services for a public-facing solar portal supporting 13,000+ consumers, 500+ vendors, and 1,000+ officers with secure role-based workflows.",
    link: "https://solar.cspdcl.co.in/",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-24">
      <h2 className="text-4xl font-bold mb-10">
        Featured Projects & Production Systems
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project.title}
            className="bg-gray-900 rounded-xl p-6 hover:scale-105 transition duration-300"
          >
            <h3 className="text-2xl font-semibold mb-3">{project.title}</h3>

            <p className="text-blue-400 text-sm mb-4">{project.tech}</p>

            <p className="text-gray-300">{project.description}</p>

            <div className="flex gap-3 mt-4">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 border border-gray-600 rounded-lg hover:bg-white hover:text-black transition"
                >
                  GitHub
                </a>
              )}

              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 border border-blue-500 rounded-lg hover:bg-blue-500 hover:text-white transition"
                >
                  Live Site
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
