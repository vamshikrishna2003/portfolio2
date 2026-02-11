import { Code, Database, Wrench, MessageSquare } from 'lucide-react';

export default function Skills() {
  const technicalSkills = [
    'Python',
    'Java',
    'JavaScript',
    'React.js',
    'Node.js',
    'Express.js',
    'MongoDB',
    'SQL',
    'HTML',
    'CSS',
    'RESTful APIs',
    'Machine Learning',
    'Power BI',
  ];

  const softSkills = [
    'Time Management',
    'Problem Solving',
    'Communication',
    'Team Collaboration',
  ];

  const languages = ['English', 'Hindi', 'Marathi', 'Telugu'];

  return (
    <section id="skills" className="py-20 bg-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <Code className="text-blue-500" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-white">Technical Skills</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {technicalSkills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-blue-500/10 text-blue-400 rounded-lg font-medium hover:bg-blue-500/20 transition-colors border border-blue-500/30"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                <MessageSquare className="text-cyan-500" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-white">Soft Skills</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {softSkills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-cyan-500/10 text-cyan-400 rounded-lg font-medium hover:bg-cyan-500/20 transition-colors border border-cyan-500/30"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800 lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                <MessageSquare className="text-green-500" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-white">Languages</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {languages.map((language) => (
                <span
                  key={language}
                  className="px-4 py-2 bg-green-500/10 text-green-400 rounded-lg font-medium hover:bg-green-500/20 transition-colors border border-green-500/30"
                >
                  {language}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 bg-gray-900 rounded-2xl p-8 border border-gray-800">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center">
              <Wrench className="text-orange-500" size={24} />
            </div>
            <h3 className="text-2xl font-bold text-white">Core Competencies</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-gray-800 rounded-lg border border-gray-700">
              <h4 className="font-semibold text-white mb-2">MERN Stack Development</h4>
              <p className="text-sm text-gray-400">
                Full-stack web applications using MongoDB, Express.js, React.js, and Node.js
              </p>
            </div>
            <div className="p-4 bg-gray-800 rounded-lg border border-gray-700">
              <h4 className="font-semibold text-white mb-2">API Development</h4>
              <p className="text-sm text-gray-400">
                RESTful API design and implementation with secure authentication
              </p>
            </div>
            <div className="p-4 bg-gray-800 rounded-lg border border-gray-700">
              <h4 className="font-semibold text-white mb-2">Database Management</h4>
              <p className="text-sm text-gray-400">
                Experience with both SQL and NoSQL databases for optimal data storage
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
