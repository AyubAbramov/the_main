import React, { useState, useEffect } from 'react';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { bookingsApi } from '../api/bookings';
import { useAuth } from '../context/AuthContext';
import type { Booking } from '../types';
import { Calendar, CreditCard, Hotel, Bed } from 'lucide-react';
import { format } from 'date-fns';
import { Link } from 'react-router-dom';

export const Profile: React.FC = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    setLoading(true);
    try {
      const data = await bookingsApi.getMyBookings();
      setBookings(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error loading bookings:', error);
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Личный кабинет</h1>
          <div className="space-y-2">
            <p className="text-gray-600">
              <span className="font-semibold">Email:</span> {user?.email}
            </p>
            {user?.nickname && (
              <p className="text-gray-600">
                <span className="font-semibold">Имя:</span> {user.nickname}
              </p>
            )}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Мои бронирования</h2>
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Загрузка бронирований...</p>
            </div>
          ) : bookings.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 text-lg">У вас нет бронирований</p>
              <Link
                to="/"
                className="mt-4 inline-block text-primary-600 hover:text-primary-700 font-medium"
              >
                Найти отель →
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking) => (
                <div key={booking.id} className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <Hotel className="h-5 w-5 text-primary-600 mr-2" />
                        <span className="text-lg font-semibold text-gray-900">
                          Бронирование #{booking.id}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 text-sm text-gray-600">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-2" />
                          <span>
                            {format(new Date(booking.data_from), 'd MMMM yyyy')} -{' '}
                            {format(new Date(booking.data_to), 'd MMMM yyyy')}
                          </span>
                        </div>
                        <div className="flex items-center">
                          <CreditCard className="h-4 w-4 mr-2" />
                          <span className="font-semibold text-gray-900">{booking.price} ₽</span>
                        </div>
                      </div>
                      <Link
                        to={`/hotels/${booking.room_id}`}
                        className="mt-4 inline-flex items-center text-primary-600 hover:text-primary-700 text-sm font-medium"
                      >
                        <Bed className="h-4 w-4 mr-1" />
                        Посмотреть номер
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
};
