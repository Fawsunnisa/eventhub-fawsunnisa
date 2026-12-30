import type { Event } from '../types/event';

const API_URL = 'http://localhost:3000';

// Get all events
export async function getEvents(): Promise<Event[]> {
  const response = await fetch(`${API_URL}/events`);

  if (!response.ok) {
    throw new Error('Failed to load events');
  }

  return response.json();
}

// Get one event by ID
export async function getEvent(id: number): Promise<Event> {
  const response = await fetch(`${API_URL}/events/${id}`);

  if (!response.ok) {
    throw new Error('Event not found');
  }

  return response.json();
}