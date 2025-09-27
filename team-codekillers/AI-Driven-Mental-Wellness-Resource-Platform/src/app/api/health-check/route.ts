import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id');
    
    if (!userId) {
      return NextResponse.json({ error: 'User ID required' }, { status: 400 });
    }

    const body = await request.json();
    const { mood, sleep_hours } = body;

    // Validate mood score
    if (typeof mood !== 'number' || mood < 1 || mood > 10) {
      return NextResponse.json({ error: 'Invalid mood score' }, { status: 400 });
    }

    // Validate sleep hours if provided
    if (sleep_hours !== undefined && (typeof sleep_hours !== 'number' || sleep_hours < 0 || sleep_hours > 24)) {
      return NextResponse.json({ error: 'Invalid sleep hours' }, { status: 400 });
    }

    // In a real app, this would save to your database
    // For now, we'll simulate a successful save
    console.log(`Health check saved for user ${userId}:`, { mood, sleep_hours });

    // Return success response
    return NextResponse.json({ 
      success: true,
      message: 'Health check data saved successfully',
      data: {
        mood,
        sleep_hours,
        timestamp: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error('Error saving health check:', error);
    return NextResponse.json(
      { error: 'Failed to save health check data' },
      { status: 500 }
    );
  }
}