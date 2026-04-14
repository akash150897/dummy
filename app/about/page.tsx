import { Target, Eye, Heart } from 'lucide-react';

export default function About() {
  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">About Us</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We are a team of passionate professionals dedicated to delivering exceptional results and building lasting relationships with our clients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-lg shadow-lg text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
              <Target className="text-primary" size={32} />
            </div>
            <h3 className="text-2xl font-semibold mb-4">Our Mission</h3>
            <p className="text-gray-600">
              To empower businesses with innovative solutions that drive growth and success in the digital age.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
              <Eye className="text-primary" size={32} />
            </div>
            <h3 className="text-2xl font-semibold mb-4">Our Vision</h3>
            <p className="text-gray-600">
              To be the leading provider of transformative solutions that shape the future of business.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
              <Heart className="text-primary" size={32} />
            </div>
            <h3 className="text-2xl font-semibold mb-4">Our Values</h3>
            <p className="text-gray-600">
              Integrity, excellence, innovation, and customer satisfaction are at the core of everything we do.
            </p>
          </div>
        </div>

        <div className="bg-gray-50 p-8 rounded-lg">
          <h2 className="text-3xl font-bold mb-6">Our Story</h2>
          <div className="space-y-4 text-gray-700">
            <p>
              Founded in 2020, our company has grown from a small startup to a trusted partner for businesses worldwide. Our journey began with a simple idea: to make technology accessible and beneficial for everyone.
            </p>
            <p>
              Over the years, we've helped hundreds of clients achieve their goals through innovative solutions, expert guidance, and unwavering commitment to excellence. Our team of experienced professionals brings together diverse skills and perspectives to deliver results that exceed expectations.
            </p>
            <p>
              Today, we continue to push boundaries, embrace new technologies, and find creative ways to solve complex challenges. Our success is measured not just by our growth, but by the success of our clients and the positive impact we make in their businesses.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
