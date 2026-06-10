export default function Experience() {
  return (
    <section
      id="experience"
      className="max-w-5xl mx-auto px-6 py-24"
    >
      <h2 className="text-4xl font-bold mb-10">
        Experience
      </h2>

      <div className="bg-gray-900 p-8 rounded-xl">
        <h3 className="text-2xl font-semibold">
          Associate Software Developer
        </h3>

        <p className="text-blue-400 mt-2">
          Cyfuture India Pvt Ltd | Jul 2024 - Present
        </p>

        <ul className="list-disc pl-5 mt-6 space-y-3 text-gray-300">
          <li>
            Developed and maintained CSPDCL Solar Portal serving
            13,000+ consumers, 500+ vendors and 1,000+ officers.
          </li>

          <li>
            Implemented secure JWT Authentication and Role-Based
            Access Control (RBAC).
          </li>

          <li>
            Built scalable REST APIs using Node.js and Azure SQL.
          </li>

          <li>
            Developed backend services for Prakash Portal with
            secure role-based authorization.
          </li>

          <li>
            Optimized Java Spring Boot APIs, improving data
            processing performance by 25-30%.
          </li>
        </ul>
      </div>
    </section>
  );
}