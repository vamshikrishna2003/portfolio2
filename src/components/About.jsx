import { Target, Award, Users } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-950 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto"></div>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 mb-12 border border-gray-700">
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              I'm a passionate software engineer with a strong foundation in both frontend and backend development.
              My expertise lies in building end-to-end web applications using the MERN stack, combining modern
              design principles with robust, scalable architecture.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              With a Bachelor's degree in Computer Science from Parul University and hands-on experience in
              developing innovative projects, I'm constantly seeking opportunities to contribute to impactful
              projects and grow within collaborative, forward-thinking teams.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-900 p-6 rounded-xl hover:bg-gray-800 transition-all border border-gray-700 group">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-500/30 transition-colors">
                <Target className="text-blue-500" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Goal-Oriented</h3>
              <p className="text-gray-400">
                Focused on delivering high-quality solutions that meet user needs and business objectives.
              </p>
            </div>

            <div className="bg-gray-900 p-6 rounded-xl hover:bg-gray-800 transition-all border border-gray-700 group">
              <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-cyan-500/30 transition-colors">
                <Award className="text-cyan-500" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Problem Solver</h3>
              <p className="text-gray-400">
                Skilled at breaking down complex problems and implementing efficient, scalable solutions.
              </p>
            </div>

            <div className="bg-gray-900 p-6 rounded-xl hover:bg-gray-800 transition-all border border-gray-700 group">
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-500/30 transition-colors">
                <Users className="text-green-500" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Team Player</h3>
              <p className="text-gray-400">
                Strong communication skills and experience collaborating in agile development environments.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
