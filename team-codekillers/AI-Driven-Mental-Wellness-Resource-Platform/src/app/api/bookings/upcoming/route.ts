import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  // Mock API endpoint for upcoming bookings
  return NextResponse.json({
    bookings: [
      {
        id: '1',
        therapistId: 'avery-jones',
        therapistName: 'Dr. Avery Jones',
        date: '2025-09-28',
        slot: '14:00',
        sessionType: 'Video session',
        notes: 'Anxiety management session'
      }
    ]
  });
}