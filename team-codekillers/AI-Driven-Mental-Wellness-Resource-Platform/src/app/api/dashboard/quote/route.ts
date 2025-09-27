import { NextRequest, NextResponse } from 'next/server';

const quotes = [
  { quote: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { quote: "Wellness is not a destination, but a journey.", author: "Anonymous" },
  { quote: "Take care of your body. It's the only place you have to live.", author: "Jim Rohn" },
  { quote: "Mental health is just as important as physical health.", author: "Anonymous" },
  { quote: "Self-care is not selfish. You cannot serve from an empty vessel.", author: "Eleanor Brown" }
];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const refresh = searchParams.get('refresh');
  
  // Get today's date as string
  const today = new Date().toISOString().slice(0, 10);
  
  // Select a quote based on the date (consistent daily quote)
  const quoteIndex = parseInt(today.replace(/-/g, '')) % quotes.length;
  const selectedQuote = quotes[quoteIndex];
  
  return NextResponse.json({
    ...selectedQuote,
    date: today,
    cached: !refresh,
    regenerated: !!refresh
  });
}