import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="max-w-5xl mx-auto px-6 py-24">
      <h2 className="text-4xl font-bold mb-8">Contact</h2>

      <div className="space-y-6 text-lg">
        <div className="flex items-center gap-3">
          <FaEnvelope />
          <span className="text-gray-400">
            shreyasinghbharadwaj.connect@gmail.com
          </span>
        </div>

        <div className="flex items-center gap-3">
          <FaGithub />
          <a
            href="https://github.com/Shreya-Singh14"
            target="_blank"
            className="hover:text-blue-400"
          >
            GitHub
          </a>
        </div>

        <div className="flex items-center gap-3">
          <FaLinkedin />
          <a
            href="https://www.linkedin.com/in/shreya-singh-3b61a820b/"
            target="_blank"
            className="hover:text-blue-400"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
