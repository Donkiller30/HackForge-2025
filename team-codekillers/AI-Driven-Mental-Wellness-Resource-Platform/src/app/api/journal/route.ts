import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  // Mock API endpoint for journal entries
  return NextResponse.json([
    {
      id: '1',
      entry: 'Had a great day today. Feeling optimistic about the future.',
      created_at: new Date().toISOString()
    }
  ]);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  
  // Mock saving journal entry
  return NextResponse.json({
    success: true,
    id: Date.now().toString(),
    entry: body.entry,
    topic: body.topic || null,
    created_at: new Date().toISOString()
  });
}