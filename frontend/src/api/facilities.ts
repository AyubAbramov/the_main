import { apiClient } from './client';
import type { Facility } from '../types';

export const facilitiesApi = {
  getAll: async () => {
    const response = await apiClient.get<Facility[]>('/facilities');
    return response.data;
  },

  create: async (data: { title: string }) => {
    const response = await apiClient.post('/facilities', data);
    return response.data;
  },
};





