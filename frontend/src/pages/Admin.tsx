import React, { useState, useEffect } from 'react';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { useAuth } from '../context/AuthContext';
import { hotelsApi } from '../api/hotels';
import { roomsApi } from '../api/rooms';
import { facilitiesApi } from '../api/facilities';
import { bookingsApi } from '../api/bookings';
import { imagesApi } from '../api/images';
import type { Hotel, Room, Facility, Booking } from '../types';
import { Plus, Trash2, Edit, Upload, Building, Bed, Calendar } from 'lucide-react';

export const Admin: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'hotels' | 'rooms' | 'bookings' | 'facilities'>('hotels');
  
  // Hotels
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [hotelForm, setHotelForm] = useState({ title: '', location: '' });
  const [editingHotel, setEditingHotel] = useState<Hotel | null>(null);

  // Rooms
  const [rooms, setRooms] = useState<Room[]>([]);
  const [selectedHotelId, setSelectedHotelId] = useState<number | null>(null);
  const [roomForm, setRoomForm] = useState({
    title: '',
    description: '',
    price: '',
    quantity: '',
    facilities_ids: [] as number[],
  });
  const [editingRoom, setEditingRoom] = useState<{ hotelId: number; room: Room } | null>(null);

  // Facilities
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const [facilityForm, setFacilityForm] = useState({ title: '' });

  // Bookings
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    if (activeTab === 'hotels') {
      loadHotels();
    } else if (activeTab === 'facilities') {
      loadFacilities();
    } else if (activeTab === 'bookings') {
      loadBookings();
    } else if (activeTab === 'rooms' && hotels.length === 0) {
      loadHotels();
    }
  }, [activeTab]);

  useEffect(() => {
    if (selectedHotelId && activeTab === 'rooms') {
      loadRooms(selectedHotelId);
    }
  }, [selectedHotelId, activeTab]);

  const loadHotels = async () => {
    try {
      const data = await hotelsApi.getAll();
      setHotels(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error loading hotels:', error);
    }
  };

  const loadRooms = async (hotelId: number) => {
    try {
      const data = await roomsApi.getByHotel(hotelId);
      setRooms(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error loading rooms:', error);
    }
  };

  const loadFacilities = async () => {
    try {
      const data = await facilitiesApi.getAll();
      setFacilities(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error loading facilities:', error);
    }
  };

  const loadBookings = async () => {
    try {
      const data = await bookingsApi.getAll();
      setBookings(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error loading bookings:', error);
    }
  };

  const handleCreateHotel = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await hotelsApi.create(hotelForm);
      setHotelForm({ title: '', location: '' });
      loadHotels();
    } catch (error) {
      alert('Ошибка при создании отеля');
    }
  };

  const handleUpdateHotel = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingHotel) return;
    try {
      await hotelsApi.update(editingHotel.id, hotelForm);
      setEditingHotel(null);
      setHotelForm({ title: '', location: '' });
      loadHotels();
    } catch (error) {
      alert('Ошибка при обновлении отеля');
    }
  };

  const handleDeleteHotel = async (id: number) => {
    if (!confirm('Удалить отель?')) return;
    try {
      await hotelsApi.delete(id);
      loadHotels();
    } catch (error) {
      alert('Ошибка при удалении отеля');
    }
  };

  const handleCreateRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedHotelId) return;
    try {
      await roomsApi.create(selectedHotelId, {
        title: roomForm.title,
        description: roomForm.description || undefined,
        price: parseInt(roomForm.price),
        quantity: parseInt(roomForm.quantity),
        facilities_ids: roomForm.facilities_ids,
      });
      setRoomForm({ title: '', description: '', price: '', quantity: '', facilities_ids: [] });
      loadRooms(selectedHotelId);
    } catch (error) {
      alert('Ошибка при создании номера');
    }
  };

  const handleUpdateRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingRoom) return;
    try {
      await roomsApi.update(editingRoom.hotelId, editingRoom.room.id, {
        title: roomForm.title,
        description: roomForm.description || undefined,
        price: parseInt(roomForm.price),
        quantity: parseInt(roomForm.quantity),
        facilities_ids: roomForm.facilities_ids,
      });
      setEditingRoom(null);
      setRoomForm({ title: '', description: '', price: '', quantity: '', facilities_ids: [] });
      loadRooms(editingRoom.hotelId);
    } catch (error) {
      alert('Ошибка при обновлении номера');
    }
  };

  const handleDeleteRoom = async (hotelId: number, roomId: number) => {
    if (!confirm('Удалить номер?')) return;
    try {
      await roomsApi.delete(hotelId, roomId);
      loadRooms(hotelId);
    } catch (error) {
      alert('Ошибка при удалении номера');
    }
  };

  const handleCreateFacility = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await facilitiesApi.create(facilityForm);
      setFacilityForm({ title: '' });
      loadFacilities();
    } catch (error) {
      alert('Ошибка при создании удобства');
    }
  };

  if (user?.email !== 'admin@admin.com' && !user?.email?.includes('admin')) {
    return (
      <ProtectedRoute>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <p className="text-red-600 text-lg">Доступ запрещен. Требуется права администратора.</p>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Панель администратора</h1>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-6">
          <nav className="-mb-px flex space-x-8">
            {[
              { id: 'hotels', label: 'Отели', icon: Building },
              { id: 'rooms', label: 'Номера', icon: Bed },
              { id: 'bookings', label: 'Бронирования', icon: Calendar },
              { id: 'facilities', label: 'Удобства', icon: Plus },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`${
                  activeTab === tab.id
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center`}
              >
                <tab.icon className="h-5 w-5 mr-2" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Hotels Tab */}
        {activeTab === 'hotels' && (
          <div>
            <form
              onSubmit={editingHotel ? handleUpdateHotel : handleCreateHotel}
              className="bg-white rounded-lg shadow-md p-6 mb-6"
            >
              <h2 className="text-xl font-bold mb-4">
                {editingHotel ? 'Редактировать отель' : 'Добавить отель'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Название отеля"
                  value={hotelForm.title}
                  onChange={(e) => setHotelForm({ ...hotelForm, title: e.target.value })}
                  className="px-3 py-2 border border-gray-300 rounded-md"
                  required
                />
                <input
                  type="text"
                  placeholder="Локация"
                  value={hotelForm.location}
                  onChange={(e) => setHotelForm({ ...hotelForm, location: e.target.value })}
                  className="px-3 py-2 border border-gray-300 rounded-md"
                  required
                />
              </div>
              <div className="mt-4 flex gap-2">
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700"
                >
                  {editingHotel ? 'Обновить' : 'Создать'}
                </button>
                {editingHotel && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingHotel(null);
                      setHotelForm({ title: '', location: '' });
                    }}
                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
                  >
                    Отмена
                  </button>
                )}
              </div>
            </form>

            <div className="space-y-4">
              {hotels.map((hotel) => (
                <div key={hotel.id} className="bg-white rounded-lg shadow-md p-6 flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-bold">{hotel.title}</h3>
                    <p className="text-gray-600">{hotel.location}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setEditingHotel(hotel);
                        setHotelForm({ title: hotel.title, location: hotel.location });
                      }}
                      className="p-2 text-primary-600 hover:bg-primary-50 rounded"
                    >
                      <Edit className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => handleDeleteHotel(hotel.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Rooms Tab */}
        {activeTab === 'rooms' && (
          <div>
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <label className="block text-sm font-medium mb-2">Выберите отель</label>
              <select
                value={selectedHotelId || ''}
                onChange={(e) => setSelectedHotelId(parseInt(e.target.value) || null)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              >
                <option value="">Выберите отель</option>
                {hotels.map((hotel) => (
                  <option key={hotel.id} value={hotel.id}>
                    {hotel.title}
                  </option>
                ))}
              </select>
            </div>

            {selectedHotelId && (
              <>
                <form
                  onSubmit={editingRoom ? handleUpdateRoom : handleCreateRoom}
                  className="bg-white rounded-lg shadow-md p-6 mb-6"
                >
                  <h2 className="text-xl font-bold mb-4">
                    {editingRoom ? 'Редактировать номер' : 'Добавить номер'}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Название номера"
                      value={roomForm.title}
                      onChange={(e) => setRoomForm({ ...roomForm, title: e.target.value })}
                      className="px-3 py-2 border border-gray-300 rounded-md"
                      required
                    />
                    <input
                      type="number"
                      placeholder="Цена за ночь"
                      value={roomForm.price}
                      onChange={(e) => setRoomForm({ ...roomForm, price: e.target.value })}
                      className="px-3 py-2 border border-gray-300 rounded-md"
                      required
                    />
                    <input
                      type="number"
                      placeholder="Количество"
                      value={roomForm.quantity}
                      onChange={(e) => setRoomForm({ ...roomForm, quantity: e.target.value })}
                      className="px-3 py-2 border border-gray-300 rounded-md"
                      required
                    />
                    <textarea
                      placeholder="Описание"
                      value={roomForm.description}
                      onChange={(e) => setRoomForm({ ...roomForm, description: e.target.value })}
                      className="px-3 py-2 border border-gray-300 rounded-md"
                    />
                  </div>
                  <div className="mt-4 flex gap-2">
                    <button
                      type="submit"
                      className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700"
                    >
                      {editingRoom ? 'Обновить' : 'Создать'}
                    </button>
                    {editingRoom && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingRoom(null);
                          setRoomForm({ title: '', description: '', price: '', quantity: '', facilities_ids: [] });
                        }}
                        className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
                      >
                        Отмена
                      </button>
                    )}
                  </div>
                </form>

                <div className="space-y-4">
                  {rooms.map((room) => (
                    <div key={room.id} className="bg-white rounded-lg shadow-md p-6 flex justify-between items-center">
                      <div>
                        <h3 className="text-lg font-bold">{room.title}</h3>
                        <p className="text-gray-600">{room.description}</p>
                        <p className="text-primary-600 font-semibold">{room.price} ₽ / ночь</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            setEditingRoom({ hotelId: selectedHotelId, room });
                            setRoomForm({
                              title: room.title,
                              description: room.description || '',
                              price: room.price.toString(),
                              quantity: room.quantity.toString(),
                              facilities_ids: [],
                            });
                          }}
                          className="p-2 text-primary-600 hover:bg-primary-50 rounded"
                        >
                          <Edit className="h-5 w-5" />
                        </button>
                        <button
                          onClick={() => handleDeleteRoom(selectedHotelId, room.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* Bookings Tab */}
        {activeTab === 'bookings' && (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <div key={booking.id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-bold">Бронирование #{booking.id}</h3>
                    <p className="text-gray-600">Пользователь ID: {booking.user_id}</p>
                    <p className="text-gray-600">Номер ID: {booking.room_id}</p>
                    <p className="text-gray-600">
                      {new Date(booking.data_from).toLocaleDateString()} -{' '}
                      {new Date(booking.data_to).toLocaleDateString()}
                    </p>
                    <p className="text-primary-600 font-semibold">{booking.price} ₽</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Facilities Tab */}
        {activeTab === 'facilities' && (
          <div>
            <form onSubmit={handleCreateFacility} className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-xl font-bold mb-4">Добавить удобство</h2>
              <div className="flex gap-4">
                <input
                  type="text"
                  placeholder="Название удобства"
                  value={facilityForm.title}
                  onChange={(e) => setFacilityForm({ title: e.target.value })}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md"
                  required
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700"
                >
                  Создать
                </button>
              </div>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {facilities.map((facility) => (
                <div key={facility.id} className="bg-white rounded-lg shadow-md p-4">
                  <h3 className="font-bold">{facility.title}</h3>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
};
