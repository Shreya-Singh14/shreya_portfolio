import { FaGithub, FaLinkedin } from "react-icons/fa";
import Image from "next/image";
export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-6">
      <Image
        src="/profile.jpeg"
        alt="Shreya Singh"
        width={180}
        height={180}
        className="rounded-full border-4 border-blue-500 shadow-lg mb-8"
      />

      <h1 className="text-6xl md:text-7xl font-bold">Shreya Singh</h1>

      <p className="text-2xl md:text-3xl mt-4 text-blue-400">
        Backend Software Engineer
      </p>

      <p className="mt-3 text-gray-400">
        Building Scalable APIs, Authentication Systems & Enterprise Applications
      </p>

      <p className="mt-6 max-w-2xl text-gray-400">
        Backend developer with 2 years of experience building REST APIs, JWT
        authentication systems, SAP integrations, MongoDB and SQL Server
        applications.
      </p>

      <div className="flex gap-4 mt-8">
        <a
          href="/Resume.pdf"
          target="_blank"
          className="w-36 text-center px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700 transition-all duration-300"
        >
          Resume
        </a>

        <a
          href="https://github.com/Shreya-Singh14"
          target="_blank"
          className="w-36 flex items-center justify-center gap-2 px-6 py-3 border border-gray-700 rounded-lg hover:bg-white hover:text-black transition-all duration-300"
        >
          <FaGithub />
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/shreya-singh-3b61a820b/"
          target="_blank"
          className="w-36 flex items-center justify-center gap-2 px-6 py-3 border border-blue-600 text-blue-500 rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-300"
        >
          <FaLinkedin />
          LinkedIn
        </a>
      </div>
    </section>
  );
}
