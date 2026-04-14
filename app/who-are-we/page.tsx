import { Users, Award, Globe, TrendingUp } from 'lucide-react';

export default function WhoAreWe() {
  const stats = [
    { icon: Users, value: '500+', label: 'Happy Clients' },
    { icon: Award, value: '50+', label: 'Awards Won' },
    { icon: Globe, value: '30+', label: 'Countries Served' },
    { icon: TrendingUp, value: '98%', label: 'Success Rate' },
  ];

  const team = [
    {
      name: 'John Smith',
      role: 'CEO & Founder',
      description: '15+ years of industry experience leading innovative projects.',
    },
    {
      name: 'Sarah Johnson',
      role: 'CTO',
      description: 'Technology expert with a passion for cutting-edge solutions.',
    },
    {
      name: 'Michael Chen',
      role: 'Head of Design',
      description: 'Creative visionary crafting beautiful user experiences.',
    },
    {
      name: 'Emily Davis',
      role: 'Head of Operations',
      description: 'Ensuring smooth execution and client satisfaction.',
    },
  ];

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">Who Are We</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We are a dynamic team of innovators, creators, and problem-solvers dedicated to transforming businesses through technology and creativity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-lg text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                <stat.icon className="text-primary" size={32} />
              </div>
              <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="mb-16">
          <h2 className="text-4xl font-bold text-center mb-12">Our Leadership Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-lg">
                <div className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-full mx-auto mb-4"></div>
                <h3 className="text-xl font-bold text-center mb-2">{member.name}</h3>
                <p className="text-primary text-center font-semibold mb-3">{member.role}</p>
                <p className="text-gray-600 text-center text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-50 p-8 rounded-lg">
          <h2 className="text-3xl font-bold mb-6 text-center">What Sets Us Apart</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Expertise</h3>
              <p className="text-gray-600">
                Our team brings decades of combined experience across various industries and technologies.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Innovation</h3>
              <p className="text-gray-600">
                We stay ahead of the curve, constantly exploring new technologies and methodologies.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Commitment</h3>
              <p className="text-gray-600">
                Your success is our success. We're dedicated to delivering results that exceed expectations.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Collaboration</h3>
              <p className="text-gray-600">
                We work closely with our clients, ensuring transparency and alignment throughout the process.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
