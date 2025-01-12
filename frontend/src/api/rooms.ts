import { apiClient } from './client';
import type { Room, RoomWithFacilities, RoomAddRequest } from '../types';

export const roomsApi = {
  getByHotel: async (hotelId: number, params?: {
    data_from?: string;
    data_to?: string;
  }) => {
    const response = await apiClient.get<Room[]>(`/hotels/${hotelId}/rooms`, { params });
    return response.data;
  },

  getById: async (hotelId: number, roomId: number) => {
    const response = await apiClient.get<RoomWithFacilities>(`/hotels/${hotelId}/rooms/${roomId}`);
    return response.data;
  },

  create: async (hotelId: number, data: RoomAddRequest) => {
    const response = await apiClient.post(`/hotels/${hotelId}/rooms`, data);
    return response.data;
  },

  update: async (hotelId: number, roomId: number, data: Partial<RoomAddRequest>) => {
    const response = await apiClient.patch(`/hotels/${hotelId}/rooms/${roomId}`, data);
    return response.data;
  },

  delete: async (hotelId: number, roomId: number) => {
    const response = await apiClient.delete(`/hotels/${hotelId}/rooms/${roomId}`);
    return response.data;
  },
};





