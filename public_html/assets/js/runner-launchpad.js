import { fetchRecentRunsREST } from './recentRuns.js';

// 🎯 Countdown to Race Date
const SUPABASE_URL = "https://zrqeuukbvpgakdqcqner.supabase.co"; // Supabase project URL
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpycWV1dWtidnBnYWtkcWNxbmVyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE3NDk4MjgsImV4cCI6MjA2NzMyNTgyOH0.-sZQhAmE5MRAKRioMqNApQwDRE7Jv0XGcqAnDxgN01c"; // Public anon API key

const raceInput = document.getElementById("raceDateInput");
const countdownDisplay = document.getElementById("raceCountdown");

// Listen for date input changes and update countdown message accordingly
raceInput?.addEventListener("change", () => {
  const raceDate = new Date(raceInput.value);
  const today = new Date();

  // Normalize dates to midnight for day difference calculation
  raceDate.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  const diffDays = Math.ceil((raceDate - today) / (1000 * 60 * 60 * 24));

  // Update countdown message based on days remaining
  countdownDisplay.textContent =
    diffDays > 0
      ? `${diffDays} day${diffDays === 1 ? "" : "s"} to go!`
      : diffDays === 0
      ? `🏁 It's race day—good luck!`
      : `That race has passed. You can enter a new one if you'd like.`;
});

// 🗂️ Scroll-to-section helper: scrolls smoothly to a section when a card is clicked and briefly highlights it
function scrollOnCardClick(cardId, sectionId) {
  const card = document.getElementById(cardId);
  const section = document.getElementById(sectionId);
  if (card && section) {
    card.addEventListener("click", () => {
      section.scrollIntoView({ behavior: "smooth" });
      section.classList.add("highlight");
      setTimeout(() => section.classList.remove("highlight"), 1000);
    });
  }
}

// Register scroll behavior for race prep and nearby events cards
scrollOnCardClick("racePrepCard", "raceCountdownSection");
scrollOnCardClick("nearbyEventsCard", "nearbyEventsSection");

// ⏱ Countdown to Waterside Half Marathon (fixed date: Sep 7, 2025)
const watersideCountdown = document.getElementById("watersideCountdown");
if (watersideCountdown) {
  const watersideDate = new Date("2025-09-07");
  const today = new Date();
  watersideDate.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  const diff = Math.ceil((watersideDate - today) / (1000 * 60 * 60 * 24));
  watersideCountdown.textContent =
    diff > 0 ? `⏳ ${diff} day${diff === 1 ? "" : "s"} to go!` : `🏁 It's race day or already passed.`;
}

// 🪄 Toggle visibility of Waterside plan/details and scroll into view
document.getElementById("watersideHalfCard")?.addEventListener("click", () => {
  const details = document.getElementById("watersideSection");
  const plan = document.getElementById("watersidePlan");
  if (details && plan) {
    details.classList.toggle("hidden");
    plan.classList.toggle("hidden");
    details.scrollIntoView({ behavior: "smooth" });
  }
});

// 🏃 Run Log Form Handling: elements and constants
const distanceInput = document.getElementById("distanceInput");
const unitSelect = document.getElementById("unitSelect");
const durationInput = document.getElementById("duration");
const noteInput = document.getElementById("note");
const runMessage = document.getElementById("runMessage");

const KM_TO_MI = 0.621371;
const MI_TO_KM = 1.60934;

// Handle run form submission: validate input, convert units, and save to Supabase
document.getElementById("runForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const value = parseFloat(distanceInput?.value || "0");
  const duration = parseInt(durationInput?.value || "0");
  const unit = unitSelect?.value || "km";
  const note = noteInput?.value.trim() || "";

  if (!value || !duration) {
    runMessage.textContent = "Please enter distance and duration.";
    return;
  }

  // Convert distance to kilometers if input is in miles
  const km = unit === "km" ? value : value * MI_TO_KM;

  await logRunToSupabase(km, unit, duration, note);

  // Reset form fields after submission
  distanceInput.value = "";
  durationInput.value = "";
  noteInput.value = "";
  unitSelect.value = "km";
});

// // Test function to verify fetch and logging to Supabase endpoint
// async function testFetchLogging() {
//   const testData = {
//     distance: 1,
//     unit: "km",
//     duration: 5,
//     note: "test"
//   };

//   try {
//     console.log("Test fetch starting...");
//     console.log("Anon Key being used:", SUPABASE_ANON_KEY);
//     const response = await fetch(`${SUPABASE_URL}/rest/v1/run_logs`, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         apikey: SUPABASE_ANON_KEY,
//         Authorization: `Bearer ${SUPABASE_ANON_KEY}`, // Authorization header required by Supabase REST
//         Prefer: "return=representation"
//       },
//       body: JSON.stringify(testData)
//     });
//     console.log("Fetch response received", response);

//     const result = await response.json();
//     console.log("Fetch JSON result:", result);

//     if (response.ok) {
//       console.log("✅ Test fetch successful");
//     } else {
//       console.error("❌ Test fetch returned error", result);
//     }
//   } catch (err) {
//     console.error("❌ Test fetch error:", err);
//   }
// }

// ☁️ Function to save a run log to Supabase via REST API
async function logRunToSupabase(km, unit, duration, note) {
  const data = {
    distance: parseFloat(km.toFixed(2)),
    unit,
    duration: parseInt(duration),
    note
  };

  try {
    console.log("Anon Key being used:", SUPABASE_ANON_KEY);
    const response = await fetch(`${SUPABASE_URL}/rest/v1/run_logs`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`, // Authorization header for secure API access
        Prefer: "return=representation"
      },
      body: JSON.stringify(data)
    });

    if (response.ok) {
      const result = await response.json();
      console.log("✅ Saved to Supabase:", result);
      runMessage.textContent = `✅ Logged: ${km.toFixed(2)} ${unit} in ${duration} min${note ? ` – "${note}"` : ""}.`;
      fetchRecentRunsREST();  // <-- Refresh recent runs immediately after logging
    } else {
      const errorText = await response.text();
      console.error("❌ Supabase error:", errorText);
      runMessage.textContent = "⚠️ Failed to save run to cloud.";
    }
  } catch (err) {
    console.error("❌ Network error:", err);
    runMessage.textContent = "⚠️ Network issue—try again later.";
  }
}

// Run a test fetch on load to verify connectivity and keys
//testFetchLogging();

// 📦 Bonus: Toggle race card expansion and smooth scroll into view
const raceCard = document.getElementById("raceCard");
const raceSection = document.getElementById("raceSection");

raceCard?.addEventListener("click", () => {
  raceSection?.classList.toggle("hidden");
  raceSection?.scrollIntoView({ behavior: "smooth" });
});

// Automatically fetch recent runs after DOM content loads
window.addEventListener('DOMContentLoaded', fetchRecentRunsREST);

// Fetch Race Countdown dates from drop down
document.getElementById("raceSelect")?.addEventListener("change", function () {
    const selectedDate = this.value;
    if (selectedDate) {
      const countdownInput = document.getElementById("raceDateInput"); // Input for custom race date
      if (countdownInput) {
        countdownInput.value = selectedDate;
        countdownInput.dispatchEvent(new Event("change")); // Triggers countdown update
      }
    }
  });
