import { ExternalLink, ShoppingBag, User, Utensils } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'Style Secure Zone',
      description: 'A virtual changing room platform using Augmented Reality (AR) and Machine Learning (ML) to allow customers to try clothes virtually, ensuring a contactless and secure shopping experience.',
      highlights: [
        'Implemented a seamless user interface for smooth navigation and virtual try-on experience',
        'Collaborated in a team to ensure optimal performance and usability',
      ],
      technologies: ['AR', 'Machine Learning', 'React.js', 'Python'],
      icon: ShoppingBag,
      link: '#',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Portfolio Website',
      description: 'A responsive personal portfolio showcasing projects and skills with modern design and interactive elements.',
      highlights: [
        'Built using modern web technologies with cross-browser compatibility',
        'Followed SEO best practices to improve online visibility',
      ],
      technologies: ['React.js', 'Tailwind CSS', 'TypeScript'],
      icon: User,
      link: '#',
      gradient: 'from-cyan-500 to-green-500',
    },
    {
      title: 'RestaurantIn',
      description: 'A full-stack restaurant management and booking platform developed using the MERN stack with comprehensive features for both customers and restaurant owners.',
      highlights: [
        'Built using MongoDB, Express.js, React.js, and Node.js for end-to-end web application development',
        'Implemented features such as restaurant listing, table booking, user authentication, and dynamic menu management',
        'Designed RESTful APIs and integrated frontend with backend for seamless data flow',
      ],
      technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
      icon: Utensils,
      link: '#',
      gradient: 'from-green-500 to-emerald-500',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gray-950 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto"></div>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            Here are some of my recent projects showcasing my skills in full-stack development,
            UI/UX design, and problem-solving.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={index}
                className="bg-gray-900 rounded-2xl hover:bg-gray-800 transition-all duration-300 overflow-hidden border border-gray-700 group"
              >
                <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>
                <div className="p-6">
                  <div className={`w-14 h-14 bg-gradient-to-r ${project.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="text-white" size={28} />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
                  <p className="text-gray-400 mb-4 leading-relaxed">{project.description}</p>

                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-300 mb-2 text-sm">Key Features:</h4>
                    <ul className="space-y-1">
                      {project.highlights.map((highlight, idx) => (
                        <li key={idx} className="text-sm text-gray-400 flex items-start">
                          <span className="text-cyan-500 mr-2">•</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-gray-800 text-gray-300 text-xs rounded-full font-medium border border-gray-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.link}
                    className={`inline-flex items-center gap-2 text-sm font-semibold bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent hover:underline`}
                  >
                    View Project
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
