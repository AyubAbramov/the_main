import { apiClient } from './client';
import type { Hotel, HotelAdd } from '../types';

export const hotelsApi = {
  getAll: async (params?: {
    page?: number;
    per_page?: number;
    location?: string;
    title?: string;
    data_from?: string;
    data_to?: string;
  }) => {
    const response = await apiClient.get<Hotel[]>('/hotels', { params });
    return response.data;
  },

  getById: async (id: number) => {
    const response = await apiClient.get<Hotel>(`/hotels/${id}`);
    return response.data;
  },

  create: async (data: HotelAdd) => {
    const response = await apiClient.post('/hotels', data);
    return response.data;
  },

  update: async (id: number, data: Partial<HotelAdd>) => {
    const response = await apiClient.patch(`/hotels/${id}`, data);
    return response.data;
  },

  delete: async (id: number) => {
    const response = await apiClient.delete(`/hotels/${id}`);
    return response.data;
  },
};
