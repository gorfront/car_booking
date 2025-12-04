import React from 'react';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
  const heroImage = 'https://images.unsplash.com/photo-1697196179507-87cd68ba7bcd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwyfHxjbGFzc2ljJTIwdmludGFnZSUyMGNhcnN8ZW58MHx8fHwxNzY0ODQ5ODQ5fDA&ixlib=rb-4.1.0&q=85';

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative h-screen flex items-center justify-center text-white"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        data-testid="hero-section"
      >
        <div className="text-center px-4 max-w-4xl">
          <p className="text-secondary text-xl mb-4 tracking-widest uppercase">
            Private Collection of Classic Cars for Rent
          </p>
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 leading-tight">
            Drive the Most{' '}
            <span className="text-secondary italic">Iconic</span>
            <br />
            Cars on the West Coast
          </h1>
          <p className="text-xl mb-8 text-gray-200">
            Experience the timeless elegance of driving a Hollywood Classic Car.
            Make your next occasion unforgettable.
          </p>
          <Link
            to="/cars"
            className="inline-block bg-secondary text-primary px-8 py-4 text-lg font-semibold rounded-md hover:bg-yellow-600 transition-all transform hover:scale-105"
            data-testid="meet-fleet-button"
          >
            Meet the Fleet
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center" data-testid="feature-1">
              <div className="text-secondary text-5xl mb-4">🚗</div>
              <h3 className="text-2xl font-display font-semibold mb-3">
                Premium Collection
              </h3>
              <p className="text-gray-600">
                Curated selection of iconic classic cars from the 1950s to 1980s
              </p>
            </div>
            <div className="text-center" data-testid="feature-2">
              <div className="text-secondary text-5xl mb-4">⭐</div>
              <h3 className="text-2xl font-display font-semibold mb-3">
                Exceptional Service
              </h3>
              <p className="text-gray-600">
                Pick up or drop off anywhere in Los Angeles with white-glove service
              </p>
            </div>
            <div className="text-center" data-testid="feature-3">
              <div className="text-secondary text-5xl mb-4">📸</div>
              <h3 className="text-2xl font-display font-semibold mb-3">
                Unforgettable Experiences
              </h3>
              <p className="text-gray-600">
                Perfect for weddings, photo shoots, events, and special occasions
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1634218094381-d892fbe9baa1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwxfHxjbGFzc2ljJTIwdmludGFnZSUyMGNhcnN8ZW58MHx8fHwxNzY0ODQ5ODQ5fDA&ixlib=rb-4.1.0&q=85"
                alt="Classic Car Interior"
                className="rounded-lg shadow-2xl"
              />
            </div>
            <div>
              <h2 className="text-4xl font-display font-bold mb-6">
                They Don't Make 'Em Like They Used To
              </h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Welcome to Hollywood Classic Cars. We are more than just a rental
                service – we are passionate enthusiasts who genuinely love and
                deeply appreciate classic cars.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Our dedication is rooted in the belief that these timeless beauties
                deserve to be both shared and cherished. As such, it is our mission
                to preserve these historic machines for generations of car
                enthusiasts and creatives alike.
              </p>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Beyond mere vehicles, our classic cars represent time capsules that
                ignite inspiration and spark creativity, and it is our passion to
                share them with you.
              </p>
              <Link
                to="/about"
                className="inline-block bg-primary text-white px-6 py-3 rounded-md hover:bg-accent transition-colors font-medium"
                data-testid="learn-more-button"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-display font-bold mb-6">
            Ready for Your Next Adventure?
          </h2>
          <p className="text-xl mb-8 text-gray-300">
            Browse our exclusive collection of classic cars and book your dream
            ride today.
          </p>
          <Link
            to="/cars"
            className="inline-block bg-secondary text-primary px-8 py-4 text-lg font-semibold rounded-md hover:bg-yellow-600 transition-all transform hover:scale-105"
            data-testid="browse-fleet-button"
          >
            Browse Our Fleet
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;