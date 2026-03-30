export interface User {
  id: number;
  email: string;
  nickname?: string;
}

export interface Hotel {
  id: number;
  title: string;
  location: string;
}

export interface Facility {
  id: number;
  title: string;
}

export interface Room {
  id: number;
  hotel_id: number;
  title: string;
  description?: string;
  price: number;
  quantity: number;
}

export interface RoomWithFacilities extends Room {
  facilities: Facility[];
}

export interface Booking {
  id: number;
  user_id: number;
  room_id: number;
  data_from: string;
  data_to: string;
  price: number;
}

export interface HotelAdd {
  title: string;
  location: string;
}

export interface RoomAddRequest {
  title: string;
  description?: string;
  price: number;
  quantity: number;
  facilities_ids: number[];
}

export interface BookingAddRequest {
  room_id: number;
  data_from: string;
  data_to: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  nickname: string;
  password: string;
}

export interface Review {
  id?: number;
  hotel_id: number;
  user_id?: number;
  rating: number;
  comment: string;
  created_at?: string;
}






