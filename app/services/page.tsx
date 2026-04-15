import { Code, Palette, Smartphone, Cloud, Database, Lock } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Code,
      title: 'Web Development',
      description: 'Custom web applications built with modern technologies. Responsive, fast, and scalable solutions tailored to your needs.',
      features: ['React & Next.js', 'Node.js Backend', 'API Integration', 'Performance Optimization'],
    },
    {
      icon: Smartphone,
      title: 'Mobile Development',
      description: 'Native and cross-platform mobile apps for iOS and Android. Beautiful interfaces with seamless user experiences.',
      features: ['iOS & Android', 'React Native', 'Flutter', 'App Store Deployment'],
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'User-centered design that combines aesthetics with functionality. Creating intuitive interfaces that users love.',
      features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
    },
    {
      icon: Cloud,
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and deployment. Leverage the power of AWS, Azure, and Google Cloud.',
      features: ['Cloud Migration', 'DevOps', 'CI/CD Pipelines', 'Infrastructure as Code'],
    },
    {
      icon: Database,
      title: 'Data Analytics',
      description: 'Transform your data into actionable insights. Advanced analytics and business intelligence solutions.',
      features: ['Data Visualization', 'Predictive Analytics', 'Big Data', 'Reporting Dashboards'],
    },
    {
      icon: Lock,
      title: 'Cybersecurity',
      description: 'Protect your digital assets with comprehensive security solutions. Proactive threat detection and prevention.',
      features: ['Security Audits', 'Penetration Testing', 'Compliance', 'Incident Response'],
    },
  ];
   
  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive solutions to help your business thrive in the digital age. From concept to deployment, we've got you covered.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                <service.icon className="text-primary" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-gray-700">
                    <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-primary to-secondary text-white p-12 rounded-lg text-center">
          <h2 className="text-4xl font-bold mb-4">Need a Custom Solution?</h2>
          <p className="text-xl mb-8">
            We specialize in creating tailored solutions for unique business challenges. Let's discuss your specific requirements.
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </div>
  );
}
