// Mock Supabase utilities for the wellness app
export interface MoodEntry {
  id: string;
  mood: number;
  sleep_hours?: number;
  created_at: string;
}

export async function fetchRecentMoodEntries(userId: string, days: number = 14): Promise<MoodEntry[]> {
  // This is a mock implementation
  // In a real app, this would connect to Supabase
  return [];
}