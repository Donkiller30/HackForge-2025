import { NextRequest, NextResponse } from 'next/server';

const focusTasks = [
  { id: 'breathing', title: '3-min breathing reset', detail: 'Guided by AI Companion' },
  { id: 'gratitude', title: 'Log a gratitude note', detail: 'Boosts mood awareness' },
  { id: 'stretch', title: 'Mindful stretch', detail: 'Release tension before bed' },
  { id: 'journal', title: 'Write a micro-journal', detail: 'Capture one sentence reflection' },
  { id: 'hydrate', title: 'Drink water', detail: 'Hydration supports clarity' },
  { id: 'movement', title: '2-min posture reset', detail: 'Unwind shoulder tension' },
];

export async function GET(request: NextRequest) {
  // Return 3 random focus tasks
  const shuffled = [...focusTasks].sort(() => Math.random() - 0.5).slice(0, 3);
  
  return NextResponse.json({
    tasks: shuffled
  });
}