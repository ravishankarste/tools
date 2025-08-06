import { supabase } from '/assets/js/supabaseClient.js';

export async function fetchRecentRunsREST() {
  const runsList = document.getElementById('recentRunsList');
  if (!runsList) return;

  runsList.innerHTML = '<li>Loading recent runs...</li>';

  try {
    const { data, error } = await supabase
      .from('run_logs')
      .select('distance,duration,note,logged_at')
      .order('logged_at', { ascending: false })
      .limit(10);

    if (error) throw error;

    if (!data || data.length === 0) {
      runsList.innerHTML = '<li>No runs logged yet.</li>';
      return;
    }

    runsList.innerHTML = data
      .map(run => {
        const distance = run.distance?.toFixed(2) || '0.00';
        const durationMinutes = Math.round(run.duration || 0);
        const notes = run.note ? ` – ${run.note}` : '';
        const date = run.logged_at ? new Date(run.logged_at).toLocaleDateString() : 'Unknown date';

        return `<li>${distance} km in ${durationMinutes} minute${durationMinutes === 1 ? '' : 's'} on ${date}${notes}</li>`;
      })
      .join('');
  } catch (error) {
    console.error("Error loading recent runs:", error);
    runsList.innerHTML = `<li>Error loading runs: ${error.message}</li>`;
  }
}
window.addEventListener('DOMContentLoaded', fetchRecentRunsREST);
