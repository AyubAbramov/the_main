import { apiClient } from './client';
import type { Booking, BookingAddRequest } from '../types';

export const bookingsApi = {
  getAll: async () => {
    const response = await apiClient.get<Booking[]>('/bookings');
    return response.data;
  },

  getMyBookings: async () => {
    const response = await apiClient.get<Booking[]>('/bookings/me');
    return response.data;
  },

  create: async (data: BookingAddRequest) => {
    const response = await apiClient.post('/bookings', data);
    return response.data;
  },
};





