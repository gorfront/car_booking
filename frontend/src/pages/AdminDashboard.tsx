import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { Car, Booking } from '../types';

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState<any>(null);
  const [cars, setCars] = useState<Car[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [activeTab, setActiveTab] = useState<'overview' | 'cars' | 'bookings'>('overview');
  const [showAddCar, setShowAddCar] = useState(false);
  const [carForm, setCarForm] = useState({
    name: '',
    year: new Date().getFullYear(),
    make: '',
    model: '',
    description: '',
    price_per_day: 0,
    transmission: 'Automatic',
    body_style: 'Convertible',
    seats: 2,
    color: '',
    image_url: '',
  });

  useEffect(() => {
    if (user?.role !== 'admin') {
      navigate('/');
      return;
    }
    fetchDashboardData();
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, carsRes, bookingsRes] = await Promise.all([
        api.get('/api/admin/stats'),
        api.get('/api/cars?status=available'),
        api.get('/api/admin/bookings'),
      ]);
      setStats(statsRes.data);
      setCars(carsRes.data.cars);
      setBookings(bookingsRes.data.bookings);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    }
  };

  const handleAddCar = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/api/cars', carForm);
      setShowAddCar(false);
      fetchDashboardData();
      setCarForm({
        name: '',
        year: new Date().getFullYear(),
        make: '',
        model: '',
        description: '',
        price_per_day: 0,
        transmission: 'Automatic',
        body_style: 'Convertible',
        seats: 2,
        color: '',
        image_url: '',
      });
    } catch (error) {
      console.error('Failed to add car:', error);
      alert('Failed to add car');
    }
  };

  const handleDeleteCar = async (carId: string) => {
    if (!window.confirm('Are you sure you want to delete this car?')) return;
    
    try {
      await api.delete(`/api/cars/${carId}`);
      fetchDashboardData();
    } catch (error) {
      console.error('Failed to delete car:', error);
      alert('Failed to delete car');
    }
  };

  const handleUpdateBookingStatus = async (bookingId: string, status: string) => {
    try {
      await api.patch(`/api/admin/bookings/${bookingId}/status`, { status });
      fetchDashboardData();
    } catch (error) {
      console.error('Failed to update booking status:', error);
      alert('Failed to update booking status');
    }
  };

  if (!user || user.role !== 'admin') {
    return null;
  }

  return (
    <div className="min-h-screen pt-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-display font-bold mb-8" data-testid="admin-dashboard-title">
          Admin Dashboard
        </h1>

        {/* Tabs */}
        <div className="flex space-x-4 mb-8 border-b">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 font-semibold ${
              activeTab === 'overview'
                ? 'border-b-2 border-secondary text-secondary'
                : 'text-gray-600'
            }`}
            data-testid="overview-tab"
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('cars')}
            className={`px-4 py-2 font-semibold ${
              activeTab === 'cars'
                ? 'border-b-2 border-secondary text-secondary'
                : 'text-gray-600'
            }`}
            data-testid="cars-tab"
          >
            Manage Cars
          </button>
          <button
            onClick={() => setActiveTab('bookings')}
            className={`px-4 py-2 font-semibold ${
              activeTab === 'bookings'
                ? 'border-b-2 border-secondary text-secondary'
                : 'text-gray-600'
            }`}
            data-testid="bookings-tab"
          >
            Manage Bookings
          </button>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && stats && (
          <div className="grid md:grid-cols-3 gap-6" data-testid="stats-cards">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-gray-600 mb-2">Total Cars</h3>
              <p className="text-3xl font-bold">{stats.totalCars}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-gray-600 mb-2">Active Bookings</h3>
              <p className="text-3xl font-bold">{stats.activeBookings}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-gray-600 mb-2">Total Revenue</h3>
              <p className="text-3xl font-bold">${stats.totalRevenue}</p>
            </div>
          </div>
        )}

        {/* Cars Tab */}
        {activeTab === 'cars' && (
          <div>
            <button
              onClick={() => setShowAddCar(!showAddCar)}
              className="mb-6 bg-secondary text-primary px-6 py-2 rounded-md font-semibold hover:bg-yellow-600"
              data-testid="add-car-button"
            >
              {showAddCar ? 'Cancel' : 'Add New Car'}
            </button>

            {showAddCar && (
              <form onSubmit={handleAddCar} className="bg-white p-6 rounded-lg shadow-md mb-6" data-testid="add-car-form">
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Car Name"
                    value={carForm.name}
                    onChange={(e) => setCarForm({ ...carForm, name: e.target.value })}
                    required
                    className="px-4 py-2 border rounded-md"
                    data-testid="car-name-input"
                  />
                  <input
                    type="number"
                    placeholder="Year"
                    value={carForm.year}
                    onChange={(e) => setCarForm({ ...carForm, year: parseInt(e.target.value) })}
                    required
                    className="px-4 py-2 border rounded-md"
                  />
                  <input
                    type="text"
                    placeholder="Make"
                    value={carForm.make}
                    onChange={(e) => setCarForm({ ...carForm, make: e.target.value })}
                    required
                    className="px-4 py-2 border rounded-md"
                  />
                  <input
                    type="text"
                    placeholder="Model"
                    value={carForm.model}
                    onChange={(e) => setCarForm({ ...carForm, model: e.target.value })}
                    required
                    className="px-4 py-2 border rounded-md"
                  />
                  <input
                    type="number"
                    placeholder="Price Per Day"
                    value={carForm.price_per_day}
                    onChange={(e) => setCarForm({ ...carForm, price_per_day: parseFloat(e.target.value) })}
                    required
                    className="px-4 py-2 border rounded-md"
                  />
                  <input
                    type="text"
                    placeholder="Color"
                    value={carForm.color}
                    onChange={(e) => setCarForm({ ...carForm, color: e.target.value })}
                    required
                    className="px-4 py-2 border rounded-md"
                  />
                  <select
                    value={carForm.transmission}
                    onChange={(e) => setCarForm({ ...carForm, transmission: e.target.value as any })}
                    className="px-4 py-2 border rounded-md"
                  >
                    <option value="Automatic">Automatic</option>
                    <option value="Manual">Manual</option>
                  </select>
                  <input
                    type="number"
                    placeholder="Seats"
                    value={carForm.seats}
                    onChange={(e) => setCarForm({ ...carForm, seats: parseInt(e.target.value) })}
                    required
                    className="px-4 py-2 border rounded-md"
                  />
                  <input
                    type="text"
                    placeholder="Body Style"
                    value={carForm.body_style}
                    onChange={(e) => setCarForm({ ...carForm, body_style: e.target.value })}
                    required
                    className="px-4 py-2 border rounded-md"
                  />
                  <input
                    type="url"
                    placeholder="Image URL"
                    value={carForm.image_url}
                    onChange={(e) => setCarForm({ ...carForm, image_url: e.target.value })}
                    required
                    className="px-4 py-2 border rounded-md"
                  />
                  <textarea
                    placeholder="Description"
                    value={carForm.description}
                    onChange={(e) => setCarForm({ ...carForm, description: e.target.value })}
                    required
                    className="px-4 py-2 border rounded-md col-span-2"
                    rows={3}
                  />
                </div>
                <button
                  type="submit"
                  className="mt-4 bg-secondary text-primary px-6 py-2 rounded-md font-semibold hover:bg-yellow-600"
                  data-testid="submit-car-button"
                >
                  Add Car
                </button>
              </form>
            )}

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="admin-cars-list">
              {cars.map((car) => (
                <div key={car.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <img src={car.image_url} alt={car.name} className="w-full h-48 object-cover" />
                  <div className="p-4">
                    <h3 className="font-semibold text-lg">{car.name}</h3>
                    <p className="text-gray-600 text-sm">${car.price_per_day}/day</p>
                    <button
                      onClick={() => handleDeleteCar(car.id)}
                      className="mt-4 bg-red-500 text-white px-4 py-2 rounded-md text-sm hover:bg-red-600"
                      data-testid={`delete-car-${car.id}`}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bookings Tab */}
        {activeTab === 'bookings' && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden" data-testid="admin-bookings-list">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Car</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Dates</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {bookings.map((booking) => (
                  <tr key={booking.id}>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium">{booking.first_name} {booking.last_name}</div>
                      <div className="text-sm text-gray-500">{booking.email}</div>
                    </td>
                    <td className="px-6 py-4 text-sm">{booking.car_name}</td>
                    <td className="px-6 py-4 text-sm">
                      {new Date(booking.start_date).toLocaleDateString()} - {new Date(booking.end_date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <select
                        value={booking.status}
                        onChange={(e) => handleUpdateBookingStatus(booking.id, e.target.value)}
                        className="px-2 py-1 border rounded"
                        data-testid={`booking-status-${booking.id}`}
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
