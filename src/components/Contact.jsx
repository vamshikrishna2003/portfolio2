import { Mail, Phone, MapPin, Send, Github, Linkedin, Trophy } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Get In Touch</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto"></div>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-gray-900 rounded-2xl p-8 border border-gray-700">
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>

              <div className="space-y-6">
                <a
                  href="mailto:guttevamshi@gmail.com"
                  className="flex items-start gap-4 p-4 rounded-lg hover:bg-blue-500/10 transition-colors group"
                >
                  <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Mail className="text-blue-500" size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-white mb-1">Email</p>
                    <p className="text-gray-400">guttevamshi@gmail.com</p>
                  </div>
                </a>

                <a
                  href="tel:+919014541966"
                  className="flex items-start gap-4 p-4 rounded-lg hover:bg-cyan-500/10 transition-colors group"
                >
                  <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Phone className="text-cyan-500" size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-white mb-1">Phone</p>
                    <p className="text-gray-400">+91 9014541966</p>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-4 rounded-lg">
                  <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-green-500" size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-white mb-1">Location</p>
                    <p className="text-gray-400">Vadodara, India</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-700">
                <h4 className="font-semibold text-white mb-4">Connect with me</h4>
                <div className="flex gap-4">
                  {/* GitHub */}
                  <a
                    href="https://github.com/vamshikrishna2003"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative w-14 h-14 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl flex items-center justify-center hover:from-gray-700 hover:to-gray-800 transition-all hover:scale-110 hover:shadow-lg hover:shadow-gray-500/20 border border-gray-700"
                    title="GitHub Profile"
                  >
                    <Github className="text-white group-hover:text-gray-200" size={22} />
                    <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                      GitHub
                    </span>
                  </a>

                  {/* LinkedIn */}
                  <a
                    href="https://www.linkedin.com/in/vamshi-krishna-gutte-070881266/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center hover:from-blue-500 hover:to-blue-600 transition-all hover:scale-110 hover:shadow-lg hover:shadow-blue-500/30"
                    title="LinkedIn Profile"
                  >
                    <Linkedin className="text-white" size={22} />
                    <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                      LinkedIn
                    </span>
                  </a>

                  {/* LeetCode */}
                  <a
                    href="https://leetcode.com/u/krishna_gutte/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative w-14 h-14 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-xl flex items-center justify-center hover:from-yellow-400 hover:to-orange-500 transition-all hover:scale-110 hover:shadow-lg hover:shadow-yellow-500/30"
                    title="LeetCode Profile"
                  >
                    <Trophy className="text-white" size={22} />
                    <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                      LeetCode
                    </span>
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-gray-900 rounded-2xl p-8 border border-gray-700">
              <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>

              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-white mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 border border-gray-700 bg-gray-800 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-white mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 border border-gray-700 bg-gray-800 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-white mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-700 bg-gray-800 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all resize-none"
                    placeholder="Your message..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-700 hover:to-cyan-700 transition-all flex items-center justify-center gap-2 hover:scale-105"
                >
                  Send Message
                  <Send size={18} />
                </button>
              </form>
            </div>
          </div>

          <div className="mt-12 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-8 text-center text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to start a project?</h3>
            <p className="text-lg mb-6 text-blue-100">
              Let's work together to bring your ideas to life!
            </p>
            <a
              href="mailto:guttevamshi@gmail.com"
              className="inline-flex items-center gap-2 px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-all hover:scale-105"
            >
              Start a Conversation
              <Send size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}