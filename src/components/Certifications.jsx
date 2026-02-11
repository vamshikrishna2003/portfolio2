import { Award, Calendar } from 'lucide-react';

export default function Certifications() {
  const certifications = [
    {
      title: 'Database and SQL',
      year: '2023',
      color: 'blue',
    },
    {
      title: 'Computer Networks and Internet Protocols',
      organization: 'NPTEL',
      year: '2024',
      color: 'cyan',
    },
    {
      title: 'Internet of Things',
      organization: 'NPTEL',
      year: '2025',
      color: 'green',
    },
  ];

  const colorClasses = {
    blue: {
      bg: 'from-blue-500 to-blue-600',
      light: 'bg-blue-500/20',
      text: 'text-blue-500',
      badge: 'bg-blue-500/20 text-blue-400 border border-blue-500/30',
    },
    cyan: {
      bg: 'from-cyan-500 to-cyan-600',
      light: 'bg-cyan-500/20',
      text: 'text-cyan-500',
      badge: 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30',
    },
    green: {
      bg: 'from-green-500 to-green-600',
      light: 'bg-green-500/20',
      text: 'text-green-500',
      badge: 'bg-green-500/20 text-green-400 border border-green-500/30',
    },
  };

  return (
    <section id="certifications" className="py-20 bg-gray-950 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Certifications</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto"></div>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            Continuous learning through professional certifications and online courses.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => {
            const colors = colorClasses[cert.color];
            return (
              <div
                key={index}
                className="bg-gray-900 rounded-2xl hover:bg-gray-800 transition-all duration-300 overflow-hidden border border-gray-700 group"
              >
                <div className={`h-2 bg-gradient-to-r ${colors.bg}`}></div>
                <div className="p-6">
                  <div className={`w-14 h-14 ${colors.light} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Award className={colors.text} size={28} />
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 line-clamp-2 min-h-[3.5rem]">
                    {cert.title}
                  </h3>

                  {cert.organization && (
                    <p className="text-sm text-gray-400 mb-3">{cert.organization}</p>
                  )}

                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-gray-500" />
                    <span className={`px-3 py-1 ${colors.badge} rounded-full text-xs font-semibold`}>
                      {cert.year}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 max-w-4xl mx-auto bg-gray-900 rounded-2xl p-8 border border-gray-700">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <Award className="text-blue-500" size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">
                Commitment to Learning
              </h3>
              <p className="text-gray-400 leading-relaxed">
                I continuously invest in professional development through recognized certification programs.
                These certifications demonstrate my dedication to staying current with industry standards
                and best practices in database management, networking, and emerging technologies like IoT.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
