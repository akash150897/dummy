import { ExternalLink } from 'lucide-react';
import { useState } from 'react';

export default function Portfolio() {
  const a = 10
  const [count, setCount] = useState(0);
  function test() {
    console.log('test');
  }
  test()
  function test2() {
    console.log('test2');
  }
  const projects = [
    {
      title: 'E-Commerce Platform',
      category: 'Web Development',
      description: 'A full-featured online shopping platform with payment integration, inventory management, and analytics.',
      technologies: ['Next.js', 'Stripe', 'PostgreSQL', 'Tailwind CSS'],
      image: 'bg-gradient-to-br from-blue-400 to-blue-600',
    },
    {
      title: 'Healthcare Mobile App',
      category: 'Mobile Development',
      description: 'Patient management system with appointment scheduling, telemedicine, and health records.',
      technologies: ['React Native', 'Firebase', 'Node.js', 'MongoDB'],
      image: 'bg-gradient-to-br from-green-400 to-green-600',
    },
    {
      title: 'Financial Dashboard',
      category: 'Data Analytics',
      description: 'Real-time financial analytics dashboard with interactive charts and predictive insights.',
      technologies: ['React', 'D3.js', 'Python', 'AWS'],
      image: 'bg-gradient-to-br from-purple-400 to-purple-600',
    },
    {
      title: 'Social Media Platform',
      category: 'Web Development',
      description: 'Community-driven platform with real-time messaging, content sharing, and user engagement features.',
      technologies: ['Next.js', 'WebSocket', 'Redis', 'Docker'],
      image: 'bg-gradient-to-br from-pink-400 to-pink-600',
    },
    {
      title: 'IoT Management System',
      category: 'Cloud Solutions',
      description: 'Centralized platform for managing IoT devices with real-time monitoring and control.',
      technologies: ['AWS IoT', 'React', 'MQTT', 'DynamoDB'],
      image: 'bg-gradient-to-br from-orange-400 to-orange-600',
    },
    {
      title: 'Learning Management System',
      category: 'Web Development',
      description: 'Comprehensive e-learning platform with course management, assessments, and progress tracking.',
      technologies: ['Next.js', 'GraphQL', 'PostgreSQL', 'Vercel'],
      image: 'bg-gradient-to-br from-indigo-400 to-indigo-600',
    },
  ];

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">Our Portfolio</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our successful projects and see how we've helped businesses achieve their goals through innovative solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {projects.map((project, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className={`h-48 ${project.image} flex items-center justify-center`}>
                <div className="text-white text-center p-6">
                  <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                  <span className="text-sm bg-white/20 px-3 py-1 rounded-full">{project.category}</span>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="mb-4">
                  <h4 className="font-semibold text-sm text-gray-700 mb-2">Technologies:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <button className="flex items-center text-primary hover:text-primary/80 font-semibold">
                  View Project <ExternalLink size={16} className="ml-2" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gray-50 p-8 rounded-lg text-center">
          <h2 className="text-3xl font-bold mb-4">Want to See More?</h2>
          <p className="text-gray-600 mb-6">
            These are just a few examples of our work. Contact us to discuss your project and see how we can help bring your vision to life.
          </p>
          <a
            href="/contact"
            className="inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            Start Your Project
          </a>
        </div>
      </div>
    </div>
  );
}
