import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { Car } from '../types';

const CarsPage: React.FC = () => {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    transmission: '',
    body_style: '',
    min_seats: '',
  });

  useEffect(() => {
    fetchCars();
  }, [filters]);

  const fetchCars = async () => {
    try {
      const params = new URLSearchParams();
      if (filters.transmission) params.append('transmission', filters.transmission);
      if (filters.body_style) params.append('body_style', filters.body_style);
      if (filters.min_seats) params.append('min_seats', filters.min_seats);

      const response = await api.get(`/api/cars?${params.toString()}`);
      setCars(response.data.cars);
    } catch (error) {
      console.error('Failed to fetch cars:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (name: string, value: string) => {
    setFilters({ ...filters, [name]: value });
  };

  const clearFilters = () => {
    setFilters({ transmission: '', body_style: '', min_seats: '' });
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-2xl font-display text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 bg-gray-50">
      {/* Header */}
      <div className="bg-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Our Classic Car Fleet
          </h1>
          <p className="text-xl text-gray-300">
            Discover our exclusive collection of iconic vehicles
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8" data-testid="car-filters">
          <div className="flex flex-wrap items-center gap-4">
            <h3 className="font-semibold text-lg mr-4">Filter By:</h3>
            
            <select
              value={filters.transmission}
              onChange={(e) => handleFilterChange('transmission', e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-secondary"
              data-testid="transmission-filter"
            >
              <option value="">All Transmissions</option>
              <option value="Manual">Manual</option>
              <option value="Automatic">Automatic</option>
            </select>

            <select
              value={filters.body_style}
              onChange={(e) => handleFilterChange('body_style', e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-secondary"
              data-testid="body-style-filter"
            >
              <option value="">All Body Styles</option>
              <option value="Convertible">Convertible</option>
              <option value="Coupe">Coupe</option>
              <option value="Sedan">Sedan</option>
              <option value="Roadster">Roadster</option>
            </select>

            <select
              value={filters.min_seats}
              onChange={(e) => handleFilterChange('min_seats', e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-secondary"
              data-testid="seats-filter"
            >
              <option value="">Any Seats</option>
              <option value="2">2+ Seats</option>
              <option value="4">4+ Seats</option>
              <option value="5">5+ Seats</option>
            </select>

            {(filters.transmission || filters.body_style || filters.min_seats) && (
              <button
                onClick={clearFilters}
                className="text-secondary hover:underline"
                data-testid="clear-filters-button"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* Cars Grid */}
        {cars.length === 0 ? (
          <div className="text-center py-12" data-testid="no-cars-message">
            <p className="text-xl text-gray-600">No cars found matching your filters.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="cars-grid">
            {cars.map((car) => (
              <Link
                key={car.id}
                to={`/cars/${car.id}`}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow group"
                data-testid={`car-card-${car.id}`}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={car.image_url}
                    alt={car.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-secondary text-primary px-3 py-1 rounded-full font-semibold">
                    ${car.price_per_day}/day
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-display font-semibold mb-2">
                    {car.name}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {car.year} {car.make} {car.model}
                  </p>
                  <div className="flex flex-wrap gap-2 text-sm text-gray-600">
                    <span className="bg-gray-100 px-3 py-1 rounded-full">
                      {car.transmission}
                    </span>
                    <span className="bg-gray-100 px-3 py-1 rounded-full">
                      {car.seats} Seats
                    </span>
                    {car.body_style && (
                      <span className="bg-gray-100 px-3 py-1 rounded-full">
                        {car.body_style}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CarsPage;
