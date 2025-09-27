import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  // Mock API endpoint for dashboard summary
  return NextResponse.json({
    moodScore: 7.2,
    sleepQuality: 85,
    aiSessions: 12,
    communityTouches: 3,
    streak: 5,
    trends: {
      days: ['2025-09-20', '2025-09-21', '2025-09-22', '2025-09-23', '2025-09-24', '2025-09-25', '2025-09-26'],
      mood: [6, 7, 8, 7, 6, 8, 7],
      sleep: [7, 6.5, 8, 7.5, 6, 7, 8],
      health: [65, 70, 80, 75, 60, 78, 75]
    }
  });
}