import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import api from '../utils/api';
import { Car } from '../types';
import { useAuth } from '../context/AuthContext';

const CarDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [bookingNotes, setBookingNotes] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  useEffect(() => {
    fetchCarDetails();
  }, [id]);

  const fetchCarDetails = async () => {
    try {
      const response = await api.get(`/api/cars/${id}`);
      setCar(response.data);
    } catch (error) {
      console.error('Failed to fetch car details:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateTotalDays = () => {
    if (!startDate || !endDate) return 0;
    const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const calculateTotalPrice = () => {
    if (!car) return 0;
    return calculateTotalDays() * car.price_per_day;
  };

  const handleBooking = async () => {
    if (!user) {
      navigate('/login', { state: { from: { pathname: `/cars/${id}` } } });
      return;
    }

    if (!startDate || !endDate) {
      setBookingError('Please select both start and end dates');
      return;
    }

    setBookingError('');
    setBookingLoading(true);

    try {
      await api.post('/api/bookings', {
        car_id: id,
        start_date: startDate.toISOString().split('T')[0],
        end_date: endDate.toISOString().split('T')[0],
        pickup_location: 'Los Angeles',
        dropoff_location: 'Los Angeles',
        notes: bookingNotes,
      });

      setBookingSuccess(true);
      setTimeout(() => {
        navigate('/my-bookings');
      }, 2000);
    } catch (error: any) {
      setBookingError(
        error.response?.data?.error || 'Failed to create booking'
      );
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-2xl font-display text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-2xl font-display text-gray-600">Car not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Car Images */}
          <div>
            <img
              src={car.image_url}
              alt={car.name}
              className="w-full h-96 object-cover rounded-lg shadow-xl mb-4"
              data-testid="car-detail-image"
            />
            {car.additional_images && car.additional_images.length > 0 && (
              <div className="grid grid-cols-3 gap-4">
                {car.additional_images.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt={`${car.name} ${idx + 1}`}
                    className="w-full h-24 object-cover rounded-lg shadow-md"
                  />
                ))}
              </div>
            )}
          </div>

          {/* Car Details & Booking */}
          <div>
            <h1 className="text-4xl font-display font-bold mb-4" data-testid="car-detail-name">
              {car.name}
            </h1>
            <p className="text-2xl text-gray-600 mb-6">
              {car.year} {car.make} {car.model}
            </p>

            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-3xl font-bold text-secondary" data-testid="car-detail-price">
                  ${car.price_per_day}
                </span>
                <span className="text-gray-600">per day</span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                <div>
                  <span className="text-gray-600">Transmission:</span>
                  <p className="font-semibold">{car.transmission}</p>
                </div>
                <div>
                  <span className="text-gray-600">Body Style:</span>
                  <p className="font-semibold">{car.body_style}</p>
                </div>
                <div>
                  <span className="text-gray-600">Seats:</span>
                  <p className="font-semibold">{car.seats}</p>
                </div>
                <div>
                  <span className="text-gray-600">Color:</span>
                  <p className="font-semibold">{car.color}</p>
                </div>
              </div>

              {/* Booking Form */}
              <div className="border-t pt-6">
                <h3 className="text-xl font-semibold mb-4">Book This Car</h3>

                {bookingSuccess && (
                  <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4" data-testid="booking-success">
                    Booking successful! Redirecting to your bookings...
                  </div>
                )}

                {bookingError && (
                  <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4" data-testid="booking-error">
                    {bookingError}
                  </div>
                )}

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Date
                  </label>
                  <DatePicker
                    selected={startDate}
                    onChange={(date) => setStartDate(date)}
                    selectsStart
                    startDate={startDate}
                    endDate={endDate}
                    minDate={new Date()}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                    placeholderText="Select start date"
                    data-testid="start-date-picker"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Date
                  </label>
                  <DatePicker
                    selected={endDate}
                    onChange={(date) => setEndDate(date)}
                    selectsEnd
                    startDate={startDate}
                    endDate={endDate}
                    minDate={startDate || new Date()}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                    placeholderText="Select end date"
                    data-testid="end-date-picker"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Notes (Optional)
                  </label>
                  <textarea
                    value={bookingNotes}
                    onChange={(e) => setBookingNotes(e.target.value)}
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md"
                    placeholder="Any special requests or notes..."
                    data-testid="booking-notes"
                  />
                </div>

                {startDate && endDate && (
                  <div className="bg-gray-50 p-4 rounded-md mb-4">
                    <div className="flex justify-between mb-2">
                      <span>Total Days:</span>
                      <span className="font-semibold">{calculateTotalDays()}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total Price:</span>
                      <span className="text-secondary" data-testid="total-price">
                        ${calculateTotalPrice()}
                      </span>
                    </div>
                  </div>
                )}

                <button
                  onClick={handleBooking}
                  disabled={bookingLoading || bookingSuccess}
                  className="w-full bg-secondary text-primary py-3 rounded-md font-semibold hover:bg-yellow-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  data-testid="book-now-button"
                >
                  {bookingLoading ? 'Processing...' : 'Book Now'}
                </button>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-4">Description</h3>
              <p className="text-gray-700 leading-relaxed">{car.description}</p>

              {car.features && car.features.length > 0 && (
                <div className="mt-6">
                  <h4 className="font-semibold mb-3">Features:</h4>
                  <ul className="grid grid-cols-2 gap-2">
                    {car.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-gray-700">
                        <span className="text-secondary mr-2">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetailPage;
