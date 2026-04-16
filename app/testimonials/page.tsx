import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  function test() {
    console.log('test');
  }
  test()
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CEO, TechStart Inc.',
      content: 'Working with this team was an absolute pleasure. They delivered our project on time and exceeded all our expectations. The attention to detail and professionalism was outstanding.',
      rating: 4.5,
      company: 'TechStart Inc.',
    },
    {
      name: 'Michael Chen',
      role: 'CTO, DataFlow Solutions',
      content: 'Their technical expertise is unmatched. They helped us build a scalable platform that handles millions of users. The team was responsive and always available to address our concerns.',
      rating: 5,
      company: 'DataFlow Solutions',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Product Manager, HealthTech',
      content: 'The mobile app they developed for us has received incredible feedback from our users. The UI/UX is intuitive and the performance is excellent. Highly recommend!',
      rating: 5,
      company: 'HealthTech',
    },
    {
      name: 'David Thompson',
      role: 'Founder, EduLearn',
      content: 'From concept to launch, they guided us through every step. Their expertise in e-learning platforms helped us create something truly special. Our user engagement has increased by 300%.',
      rating: 5,
      company: 'EduLearn',
    },
    {
      name: 'Lisa Anderson',
      role: 'Marketing Director, ShopNow',
      content: 'The e-commerce platform they built for us is robust and user-friendly. Our conversion rates have improved significantly. The team was professional and delivered exceptional results.',
      rating: 5,
      company: 'ShopNow',
    },
    {
      name: 'James Wilson',
      role: 'Operations Manager, LogiTech',
      content: 'Their cloud solutions transformed our infrastructure. We now have better scalability, reduced costs, and improved performance. The migration was seamless and well-planned.',
      rating: 5,
      company: 'LogiTech',
    },
    {
      name: 'Maria Garcia',
      role: 'Director, FinanceHub',
      content: 'The analytics dashboard they created provides us with real-time insights that have been game-changing for our business. The data visualization is clear and actionable.',
      rating: 5,
      company: 'FinanceHub',
    },
    {
      name: 'Robert Brown',
      role: 'VP of Technology, SecureNet',
      content: 'Their cybersecurity solutions gave us peace of mind. The security audit was thorough and the implementation was flawless. Our systems are now more secure than ever.',
      rating: 5,
      company: 'SecureNet',
    },
    {
      name: 'Jennifer Lee',
      role: 'Co-Founder, SocialConnect',
      content: 'Building a social platform is complex, but they made it look easy. The real-time features work perfectly and the user experience is fantastic. Couldn\'t be happier!',
      rating: 5,
      company: 'SocialConnect',
    },
  ];

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">Client Testimonials</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our clients have to say about working with us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-lg relative">
              <Quote className="absolute top-4 right-4 text-primary/20" size={48} />
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="text-yellow-400 fill-current" size={20} />
                ))}
              </div>
              <p className="text-gray-700 mb-6 relative z-10">{testimonial.content}</p>
              <div className="border-t pt-4">
                <p className="font-semibold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-600">{testimonial.role}</p>
                <p className="text-sm text-primary font-medium">{testimonial.company}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-primary to-secondary text-white p-12 rounded-lg text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Join Our Success Stories?</h2>
          <p className="text-xl mb-8">
            Let's create something amazing together. Get in touch and start your journey to success.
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
  );
}
