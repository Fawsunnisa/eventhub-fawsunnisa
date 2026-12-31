export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  venue: string;
  city: string;
  category: string;
  price: number;
  imageUrl?: string;
  seatsTotal: number;
  seatsBooked: number;
  currency: string;
}