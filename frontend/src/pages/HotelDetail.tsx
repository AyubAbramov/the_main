import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { hotelsApi } from '../api/hotels';
import { roomsApi } from '../api/rooms';
import { bookingsApi } from '../api/bookings';
import { useAuth } from '../context/AuthContext';
import { ReviewSection } from '../components/ReviewSection';
import type { Hotel, Room } from '../types';
import { MapPin, Bed, Users, Calendar, CreditCard, Star } from 'lucide-react';
import { format } from 'date-fns';

export const HotelDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [hotel, setHotel] = useState<Hotel | null>(null);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [dateFrom, setDateFrom] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [dateTo, setDateTo] = useState(format(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), 'yyyy-MM-dd'));
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    if (id) {
      loadHotel();
      loadRooms();
    }
  }, [id, dateFrom, dateTo]);

  const loadHotel = async () => {
    if (!id) return;
    try {
      const data = await hotelsApi.getById(parseInt(id));
      setHotel(data);
    } catch (error) {
      console.error('Error loading hotel:', error);
    }
  };

  const loadRooms = async () => {
    if (!id) return;
    setLoading(true);
    try {
      const data = await roomsApi.getByHotel(parseInt(id), {
        data_from: dateFrom,
        data_to: dateTo,
      });
      setRooms(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error loading rooms:', error);
      setRooms([]);
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async (room: Room) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setBookingLoading(true);
    try {
      await bookingsApi.create({
        room_id: room.id,
        data_from: dateFrom,
        data_to: dateTo,
      });
      alert('Бронирование успешно создано!');
      setSelectedRoom(null);
    } catch (error: any) {
      alert(error.response?.data?.detail || 'Ошибка при создании бронирования');
    } finally {
      setBookingLoading(false);
    }
  };

  if (!hotel && !loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <p className="text-gray-600 text-lg">Отель не найден</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {hotel && (
        <>
          {/* Hotel Header */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{hotel.title}</h1>
            <div className="flex items-center text-gray-600 mb-4">
              <MapPin className="h-5 w-5 mr-2" />
              <span>{hotel.location}</span>
            </div>
            
            {/* Date Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 pt-6 border-t">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Дата заезда
                </label>
                <input
                  type="date"
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Дата выезда
                </label>
                <input
                  type="date"
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
            </div>
          </div>

          {/* Rooms List */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Доступные номера</h2>
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
                <p className="mt-4 text-gray-600">Загрузка номеров...</p>
              </div>
            ) : rooms.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <Bed className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 text-lg">Нет доступных номеров на выбранные даты</p>
                <p className="text-gray-500 mt-2">Попробуйте изменить даты</p>
              </div>
            ) : (
              <div className="space-y-6">
                {rooms.map((room) => (
                  <div key={room.id} className="bg-white rounded-lg shadow-md p-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{room.title}</h3>
                        {room.description && (
                          <p className="text-gray-600 mb-4">{room.description}</p>
                        )}
                        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                          <div className="flex items-center">
                            <Users className="h-4 w-4 mr-1" />
                            <span>До {room.quantity} гостей</span>
                          </div>
                          <div className="flex items-center">
                            <Bed className="h-4 w-4 mr-1" />
                            <span>Доступно: {room.quantity}</span>
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 md:mt-0 md:ml-6 flex flex-col items-end">
                        <div className="text-2xl font-bold text-primary-600 mb-2">
                          {room.price} ₽
                          <span className="text-sm font-normal text-gray-500">/ ночь</span>
                        </div>
                        <button
                          onClick={() => handleBooking(room)}
                          disabled={bookingLoading}
                          className="px-6 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {bookingLoading ? 'Бронируем...' : 'Забронировать'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Reviews Section */}
          <ReviewSection hotelId={hotel.id} />
        </>
      )}
    </div>
  );
};
