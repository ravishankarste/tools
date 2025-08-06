const API_PROXY = 'https://tools.thekonese.com/proxy.php';
const API_KEY = 'buy_own_house_this_december';

export async function initPlanCreation({ onSubmit }) {
  // Fetch runners and coaches from API
  const [runnersData, coachesData] = await Promise.all([
    fetch(`${API_PROXY}?sheet=Runners&key=${API_KEY}`).then(r => r.json()),
    fetch(`${API_PROXY}?sheet=Coaches&key=${API_KEY}`).then(r => r.json()),
  ]);

  // Process runners and coaches into simplified arrays
  const runners = runnersData.map((r, i) => ({ id: `r${i}`, name: r['Runner Name'] }));
  
  let currentCoachName = '';
  const coachMap = {};
  coachesData.forEach(row => {
    const coachName = row['Coach Name']?.trim() || currentCoachName;
    if (!coachName) return;
    currentCoachName = coachName;
    const runnerName = row['Assigned Runners']?.trim();
    if (!coachMap[coachName]) {
      coachMap[coachName] = { id: `c${Object.keys(coachMap).length}`, name: coachName };
    }
  });
  const coaches = Object.values(coachMap);

  // Populate runners dropdown
  const runnerSelect = document.getElementById('runner');
  runners.forEach(runner => {
    const option = document.createElement('option');
    option.value = runner.name;
    option.textContent = runner.name;
    runnerSelect.appendChild(option);
  });

  // Populate coaches dropdown
  const coachSelect = document.getElementById('coach');
  coaches.forEach(coach => {
    const option = document.createElement('option');
    option.value = coach.name;
    option.textContent = coach.name;
    coachSelect.appendChild(option);
  });

  // Form submission
  const form = document.getElementById('plan-form');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const newPlan = {
      "Runner Name": runnerSelect.value,
      Coach: coachSelect.value,
      Week: Number(document.getElementById('week').value),
      Day: document.getElementById('day').value.trim(),
      Activity: document.getElementById('activity').value.trim(),
      Notes: document.getElementById('notes').value.trim(),
      Status: document.getElementById('status').value,
    };

    // Basic validation
    if (!newPlan["Runner Name"] || !newPlan.Coach || !newPlan.Week || !newPlan.Day || !newPlan.Activity) {
      alert('Please fill in all required fields.');
      return;
    }

    try {
        const response = await fetch(API_PROXY, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            key: API_KEY,
            sheet: "Plans",
            ...newPlan,
          }),
        });
  
        const result = await response.json();
        if (result.status !== "success") {
          alert("Failed to submit plan: " + (result.error || "Unknown error"));
          return;
        }
      } catch (err) {
        console.error("Submission error:", err);
        alert("Network error while submitting plan.");
        return;
      }
  
      // Call the callback only if successful
      if (onSubmit) {
        onSubmit(newPlan);
      }
  
      form.reset();
  });
}
