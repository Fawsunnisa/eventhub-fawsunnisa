
import data from '../../../data/db.json';

let bookings: Record<string, unknown>[] = [...data.bookings];

export async function GET() {
  return Response.json(bookings);
}

export async function POST(request: Request) {
  const booking = await request.json();

  if (!booking.fullName || !booking.email || !booking.eventId) {
    return Response.json(
      { message: 'Please fill in all required fields.' },
      { status: 400 }
    );
  }

  const newBooking = {
    ...booking,
    id: `booking-${Date.now()}`,
    bookingDate: new Date().toISOString(),
  };

  bookings.push(newBooking);

  return Response.json(newBooking, { status: 201 });
}
