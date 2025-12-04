import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { Booking } from '../types';
import { useAuth } from '../context/AuthContext';

const MyBookingsPage: React.FC = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await api.get('/api/bookings/my-bookings');
      setBookings(response.data.bookings);
    } catch (error) {
      console.error('Failed to fetch bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId: string) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    try {
      await api.patch(`/api/bookings/${bookingId}/cancel`);
      fetchBookings(); // Refresh list
    } catch (error) {
      console.error('Failed to cancel booking:', error);
      alert('Failed to cancel booking');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-display font-bold mb-8">My Bookings</h1>

        {bookings.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center" data-testid="no-bookings">
            <p className="text-xl text-gray-600 mb-6">
              You haven't made any bookings yet.
            </p>
            <Link
              to="/cars"
              className="inline-block bg-secondary text-primary px-6 py-3 rounded-md font-semibold hover:bg-yellow-600 transition-colors"
            >
              Browse Our Fleet
            </Link>
          </div>
        ) : (
          <div className="space-y-6" data-testid="bookings-list">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-white rounded-lg shadow-md overflow-hidden"
                data-testid={`booking-${booking.id}`}
              >
                <div className="md:flex">
                  <div className="md:w-1/3">
                    <img
                      src={booking.image_url}
                      alt={booking.car_name}
                      className="w-full h-48 md:h-full object-cover"
                    />
                  </div>
                  <div className="md:w-2/3 p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-2xl font-display font-semibold mb-2">
                          {booking.car_name}
                        </h3>
                        <p className="text-gray-600">
                          {booking.year} {booking.make} {booking.model}
                        </p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(
                          booking.status
                        )}`}
                      >
                        {booking.status.toUpperCase()}
                      </span>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
                      <div>
                        <span className="text-gray-600">Start Date:</span>
                        <p className="font-semibold">
                          {new Date(booking.start_date).toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-600">End Date:</span>
                        <p className="font-semibold">
                          {new Date(booking.end_date).toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-600">Total Days:</span>
                        <p className="font-semibold">{booking.total_days}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Total Price:</span>
                        <p className="font-semibold text-secondary">
                          ${booking.total_price}
                        </p>
                      </div>
                    </div>

                    {booking.pickup_location && (
                      <div className="mb-4 text-sm">
                        <span className="text-gray-600">Pickup Location:</span>
                        <p className="font-semibold">{booking.pickup_location}</p>
                      </div>
                    )}

                    {booking.notes && (
                      <div className="mb-4 text-sm">
                        <span className="text-gray-600">Notes:</span>
                        <p className="text-gray-700">{booking.notes}</p>
                      </div>
                    )}

                    {(booking.status === 'pending' || booking.status === 'confirmed') && (
                      <button
                        onClick={() => handleCancelBooking(booking.id)}
                        className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors text-sm"
                        data-testid={`cancel-booking-${booking.id}`}
                      >
                        Cancel Booking
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookingsPage;
