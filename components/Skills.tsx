const skills = [
  "Java",
  "Spring Boot",
  "Node.js",
  "Express.js",
  "JavaScript",
  "MongoDB",
  "Azure SQL",
  "PostgreSQL",
  "JWT",
  "RBAC",
  "REST APIs",
  "Git",
  "Microservices",
  "Spring Security",
  "OOP",
  "MVC"
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="max-w-5xl mx-auto px-6 py-24"
    >
      <h2 className="text-4xl font-bold mb-8">
        Skills
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {skills.map((skill) => (
          <div
            key={skill}
            className="bg-gray-900 p-4 rounded-lg text-center"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}