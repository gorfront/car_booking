import React from 'react';
import { Link } from 'react-router-dom';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section
        className="relative h-96 flex items-center justify-center text-white"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1697196180794-be968e5c906f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwzfHxjbGFzc2ljJTIwdmludGFnZSUyMGNhcnN8ZW58MHx8fHwxNzY0ODQ5ODQ5fDA&ixlib=rb-4.1.0&q=85')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="text-center px-4">
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-4">
            About Hollywood Classic Cars
          </h1>
          <p className="text-xl text-gray-200">
            Preserving automotive history, one classic at a time
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-display font-bold mb-8 text-center">
            Our Story
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700">
            <p className="mb-6 leading-relaxed">
              Hollywood Classic Cars was born from a deep passion for automotive
              excellence and a desire to share the magic of classic vehicles with
              the world. What started as a personal collection has evolved into
              Los Angeles's premier classic car rental service.
            </p>
            <p className="mb-6 leading-relaxed">
              Each vehicle in our fleet has been carefully selected, meticulously
              maintained, and lovingly restored to ensure an authentic and
              unforgettable driving experience. We believe that classic cars are
              more than just transportation – they're rolling works of art, time
              machines that connect us to a bygone era of craftsmanship and style.
            </p>
            <p className="mb-6 leading-relaxed">
              Our mission is simple: to preserve these automotive treasures and
              make them accessible to enthusiasts, collectors, filmmakers, and
              anyone who appreciates the timeless beauty of classic automobiles.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-display font-bold mb-12 text-center">
            What We Stand For
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-display font-semibold mb-4 text-secondary">
                Authenticity
              </h3>
              <p className="text-gray-700">
                Every car in our collection is authentic, properly documented, and
                maintained to the highest standards.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-display font-semibold mb-4 text-secondary">
                Passion
              </h3>
              <p className="text-gray-700">
                We're not just renting cars – we're sharing our love for
                automotive history and creating memorable experiences.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-display font-semibold mb-4 text-secondary">
                Excellence
              </h3>
              <p className="text-gray-700">
                From vehicle condition to customer service, we strive for
                excellence in every aspect of your rental experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-display font-bold mb-6">
            Experience the Difference
          </h2>
          <p className="text-xl mb-8 text-gray-300">
            Discover why Hollywood Classic Cars is the premier choice for classic
            car rentals in Los Angeles.
          </p>
          <Link
            to="/cars"
            className="inline-block bg-secondary text-primary px-8 py-4 text-lg font-semibold rounded-md hover:bg-yellow-600 transition-all"
          >
            View Our Collection
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;