import { GraduationCap, BookOpen } from 'lucide-react';

export default function Education() {
  return (
    <section id="education" className="py-20 bg-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Education</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          <div className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-700 hover:border-gray-600 transition-colors">
            <div className="h-2 bg-gradient-to-r from-blue-500 to-cyan-500"></div>
            <div className="p-8">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-blue-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="text-blue-500" size={32} />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                    <h3 className="text-2xl font-bold text-white">
                      Bachelor of Technology
                    </h3>
                    <span className="inline-block px-4 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold mt-2 sm:mt-0 border border-blue-500/30">
                      CGPA: 6.92
                    </span>
                  </div>
                  <p className="text-lg text-gray-300 font-medium mb-2">
                    Computer Science and Engineering
                  </p>
                  <p className="text-gray-500 mb-4">Parul University, Vadodara</p>

                  <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                    <h4 className="font-semibold text-white mb-2 flex items-center gap-2">
                      <BookOpen size={18} className="text-blue-500" />
                      Relevant Coursework
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {['Data Structures', 'Web Development', 'Algorithms', 'Operating Systems'].map(
                        (course) => (
                          <span
                            key={course}
                            className="px-3 py-1 bg-gray-700 text-gray-300 rounded-lg text-sm font-medium border border-gray-600"
                          >
                            {course}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-700 hover:border-gray-600 transition-colors">
            <div className="h-2 bg-gradient-to-r from-cyan-500 to-green-500"></div>
            <div className="p-8">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-cyan-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="text-cyan-500" size={32} />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                    <h3 className="text-2xl font-bold text-white">
                      Higher Secondary Education
                    </h3>
                    <span className="inline-block px-4 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-sm font-semibold mt-2 sm:mt-0 border border-cyan-500/30">
                      82.1%
                    </span>
                  </div>
                  <p className="text-gray-400">
                    Strong foundation in science and mathematics, preparing for advanced studies in computer science.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
