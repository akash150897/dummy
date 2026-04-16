import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  function test() {
    console.log('test');
  }
  test()
  const faqs = [
    {
      question: 'What services do you offer?',
      answer: 'We offer a comprehensive range of services including web development, mobile app development, UI/UX design, cloud solutions, data analytics, and cybersecurity. We specialize in creating custom solutions tailored to your specific business needs.',
    },
    {
      question: 'How long does a typical project take?',
      answer: 'Project timelines vary depending on scope and complexity. A simple website might take 4-6 weeks, while a complex web application could take 3-6 months. We provide detailed timelines during the planning phase and keep you updated throughout the project.',
    },
    {
      question: 'What is your development process?',
      answer: 'Our process includes four main phases: Discovery & Research, Planning & Strategy, Development & Implementation, and Launch & Support. We use agile methodologies to ensure flexibility and continuous improvement throughout the project.',
    },
    {
      question: 'Do you provide ongoing support after launch?',
      answer: 'Yes! We offer comprehensive post-launch support including maintenance, updates, bug fixes, and feature enhancements. We have various support packages to suit different needs and budgets.',
    },
    {
      question: 'What technologies do you work with?',
      answer: 'We work with modern technologies including React, Next.js, Node.js, Python, React Native, Flutter, AWS, Azure, Google Cloud, and many more. We choose the best technology stack based on your project requirements.',
    },
    {
      question: 'How much does a project cost?',
      answer: 'Project costs vary based on scope, complexity, and requirements. We offer flexible pricing models and work with various budgets. Contact us for a detailed quote tailored to your specific needs.',
    },
    {
      question: 'Can you work with our existing team?',
      answer: 'Absolutely! We can integrate seamlessly with your existing team, whether you need additional resources, specialized expertise, or full project management. We adapt to your workflow and communication preferences.',
    },
    {
      question: 'Do you sign NDAs?',
      answer: 'Yes, we understand the importance of confidentiality. We are happy to sign Non-Disclosure Agreements (NDAs) to protect your intellectual property and sensitive information.',
    },
    {
      question: 'What industries do you serve?',
      answer: 'We work with clients across various industries including healthcare, finance, e-commerce, education, logistics, and more. Our diverse experience allows us to bring best practices from different sectors to your project.',
    },
    {
      question: 'How do we get started?',
      answer: 'Getting started is easy! Contact us through our contact form or give us a call. We\'ll schedule an initial consultation to discuss your project, understand your needs, and provide recommendations on the best path forward.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-600">
            Find answers to common questions about our services, process, and how we work.
          </p>
        </div>

        <div className="space-y-4 mb-16">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-lg text-gray-900">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="text-primary flex-shrink-0" size={24} />
                ) : (
                  <ChevronDown className="text-gray-400 flex-shrink-0" size={24} />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 bg-gray-50 border-t">
                  <p className="text-gray-700">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-primary to-secondary text-white p-8 rounded-lg text-center">
          <h2 className="text-3xl font-bold mb-4">Still Have Questions?</h2>
          <p className="text-lg mb-6">
            We're here to help! Contact us and we'll be happy to answer any questions you may have.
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
