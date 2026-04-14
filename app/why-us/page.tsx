import { CheckCircle, Star, Clock, DollarSign, Shield, Headphones } from 'lucide-react';

export default function WhyUs() {
  const reasons = [
    {
      icon: Star,
      title: 'Proven Excellence',
      description: 'Our track record speaks for itself. We\'ve successfully delivered hundreds of projects with outstanding results.',
    },
    {
      icon: Clock,
      title: 'On-Time Delivery',
      description: 'We respect your time and deadlines. Our efficient processes ensure timely project completion without compromising quality.',
    },
    {
      icon: DollarSign,
      title: 'Competitive Pricing',
      description: 'Get premium quality services at fair prices. We offer flexible packages tailored to your budget and needs.',
    },
    {
      icon: Shield,
      title: 'Security & Privacy',
      description: 'Your data is safe with us. We implement industry-leading security measures to protect your information.',
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Our dedicated support team is always available to assist you, ensuring smooth operations around the clock.',
    },
    {
      icon: CheckCircle,
      title: 'Quality Assurance',
      description: 'Rigorous testing and quality checks ensure that every deliverable meets the highest standards of excellence.',
    },
  ];

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">Why Choose Us</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover what makes us the preferred choice for businesses worldwide. Our commitment to excellence sets us apart.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {reasons.map((reason, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                <reason.icon className="text-primary" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">{reason.title}</h3>
              <p className="text-gray-600">{reason.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-primary to-secondary text-white p-12 rounded-lg mb-16">
          <div className="text-center">
            <h2 className="text-4xl font-bold mb-6">Our Commitment to You</h2>
            <div className="max-w-3xl mx-auto space-y-4 text-lg">
              <p>
                We don't just deliver projects—we build partnerships. Your success is our priority, and we go above and beyond to ensure you achieve your goals.
              </p>
              <p>
                With transparent communication, agile methodologies, and a customer-first approach, we make the entire process smooth and enjoyable.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 p-8 rounded-lg">
          <h2 className="text-3xl font-bold mb-8 text-center">What Our Clients Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="text-yellow-400 fill-current" size={20} />
                ))}
              </div>
              <p className="text-gray-600 mb-4">
                "Outstanding service! They exceeded our expectations and delivered a product that transformed our business."
              </p>
              <p className="font-semibold">- Alex Thompson</p>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="text-yellow-400 fill-current" size={20} />
                ))}
              </div>
              <p className="text-gray-600 mb-4">
                "Professional, reliable, and innovative. Working with them was a pleasure from start to finish."
              </p>
              <p className="font-semibold">- Maria Garcia</p>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="text-yellow-400 fill-current" size={20} />
                ))}
              </div>
              <p className="text-gray-600 mb-4">
                "The best decision we made! Their expertise and dedication helped us achieve remarkable results."
              </p>
              <p className="font-semibold">- David Lee</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
