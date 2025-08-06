// supabaseClient.js
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = "https://zrqeuukbvpgakdqcqner.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpycWV1dWtidnBnYWtkcWNxbmVyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE3NDk4MjgsImV4cCI6MjA2NzMyNTgyOH0.-sZQhAmE5MRAKRioMqNApQwDRE7Jv0XGcqAnDxgN01c";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Fetch recent runs
export async function fetchRecentRuns(limit = 10) {
  const { data, error } = await supabase
    .from('run_logs')
    .select('distance, duration, note, logged_at')
    .order('logged_at', { ascending: false })
    .limit(limit);

  if (error) {
    console.error("Error fetching recent runs:", error);
    throw error;
  }
  return data;
}

// Log a new run
export async function logRun({ distance, unit, duration, note }) {
  const { data, error } = await supabase
    .from('run_logs')
    .insert([{ distance, unit, duration, note }])
    .select();

  if (error) {
    console.error("Error logging run:", error);
    throw error;
  }
  return data;
}