import { Github, Linkedin, Code2, Mail, ChevronDown } from 'lucide-react';

export default function Hero() {
  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Profile Picture */}
          <div className="mb-8 flex justify-center animate-fade-in">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full blur-lg opacity-75 animate-pulse"></div>
              <div className="relative w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 rounded-full p-1 bg-gradient-to-r from-blue-500 to-cyan-500">
                <img
                  src="/profile.png"
                  alt="Vamshi Krishna Gutte"
                  className="w-full h-full rounded-full object-cover border-4 border-black"
                />
              </div>
            </div>
          </div>

          <div className="mb-8 animate-fade-in">
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
                Vamshi Krishna Gutte
              </span>
            </h1>
            <p className="text-xl sm:text-2xl md:text-3xl text-gray-300 mb-6">
              Full Stack Developer & Software Engineer
            </p>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Detail-oriented and passionate software engineer specializing in the MERN stack.
              Building robust, scalable web applications and solving complex problems through efficient algorithms.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <a
              href="https://github.com/vamshikrishna2003"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-all hover:scale-105 border border-gray-700"
            >
              <Github size={20} />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/vamshi-krishna-gutte-070881266/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all hover:scale-105"
            >
              <Linkedin size={20} />
              LinkedIn
            </a>
            <a
              href="https://leetcode.com/u/krishna_gutte/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-all hover:scale-105"
            >
              <Code2 size={20} />
              LeetCode
            </a>
            <a
              href="mailto:guttevamshi@gmail.com"
              className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-all hover:scale-105"
            >
              <Mail size={20} />
              Email Me
            </a>
          </div>

          <div className="flex justify-center gap-4 text-sm text-gray-500">
            <a href="tel:+919014541966" className="hover:text-cyan-500 transition-colors">
              +91 9014541966
            </a>
            <span>•</span>
            <a href="mailto:guttevamshi@gmail.com" className="hover:text-cyan-500 transition-colors">
              guttevamshi@gmail.com
            </a>
          </div>
        </div>
      </div>

      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
      >
        <ChevronDown size={32} className="text-gray-600 hover:text-cyan-500 transition-colors" />
      </button>
    </section>
  );
}