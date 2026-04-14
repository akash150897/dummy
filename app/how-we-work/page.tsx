import { Search, Lightbulb, Code, Rocket } from 'lucide-react';

export default function HowWeWork() {
  const steps = [
    {
      icon: Search,
      title: 'Discovery & Research',
      description: 'We begin by understanding your business, goals, and challenges. Through detailed research and analysis, we identify opportunities and create a strategic roadmap.',
    },
    {
      icon: Lightbulb,
      title: 'Planning & Strategy',
      description: 'Our team develops a comprehensive plan tailored to your needs. We define clear objectives, timelines, and deliverables to ensure project success.',
    },
    {
      icon: Code,
      title: 'Development & Implementation',
      description: 'Using cutting-edge technologies and best practices, we bring your vision to life. Our agile approach ensures flexibility and continuous improvement.',
    },
    {
      icon: Rocket,
      title: 'Launch & Support',
      description: 'We ensure a smooth launch and provide ongoing support to help you succeed. Our commitment doesn\'t end at delivery—we\'re here for the long term.',
    },
  ];

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">How We Work</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our proven process ensures successful outcomes for every project. We combine expertise, creativity, and dedication to deliver exceptional results.
          </p>
        </div>

        <div className="space-y-12">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`flex flex-col ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              } items-center gap-8`}
            >
              <div className="flex-1">
                <div className="bg-white p-8 rounded-lg shadow-lg">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                    <step.icon className="text-primary" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">
                    Step {index + 1}: {step.title}
                  </h3>
                  <p className="text-gray-600 text-lg">{step.description}</p>
                </div>
              </div>
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold">
                  {index + 1}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-primary to-secondary text-white p-8 rounded-lg">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-xl mb-6">
              Let's discuss your project and how we can help you achieve your goals.
            </p>
            <a
              href="/contact"
              className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Contact Us Today
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
