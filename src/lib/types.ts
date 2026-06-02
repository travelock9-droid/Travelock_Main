export interface Flight {
  id: string;
  airline: string;
  airlineCode: string;
  flightNumber: string;
  origin: string;
  originCode: string;
  destination: string;
  destinationCode: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  stops: number;
  stopInfo?: string;
  price: number;
  currency: string;
  cabinClass: string;
  seatsLeft?: number;
  logoUrl?: string;
}

export interface Hotel {
  id: string;
  name: string;
  location: string;
  stars: number;
  rating: number;
  reviewCount: number;
  pricePerNight: number;
  currency: string;
  imageUrl?: string;
  amenities: string[];
  checkIn?: string;
  checkOut?: string;
  deal?: string;
}

export interface Bus {
  id: string;
  operator: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number;
  currency: string;
  amenities: string[];
  seatsAvailable: number;
}

export interface SearchParams {
  from?: string;
  to?: string;
  date?: string;
  returnDate?: string;
  adults?: string;
  children?: string;
  cabinClass?: string;
}

export interface HotelSearchParams {
  destination?: string;
  checkin?: string;
  checkout?: string;
  guests?: string;
  rooms?: string;
}

export interface Seat {
  id: string;
  row: number;
  col: string;
  type: 'standard' | 'premium' | 'occupied' | 'selected';
  price?: number;
}

export interface Booking {
  id: string;
  reference: string;
  type: 'flight' | 'hotel' | 'bus';
  status: 'confirmed' | 'pending' | 'cancelled' | 'completed';
  title: string;
  subtitle: string;
  date: string;
  price: number;
  currency: string;
  origin?: string;
  destination?: string;
}
