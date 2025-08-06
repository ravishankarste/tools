import {
  getRunners, setRunners,
  getCoaches, setCoaches,
  getPlans, setPlans
} from './data-store.js';

document.addEventListener('DOMContentLoaded', () => {
  const roleSelect       = document.getElementById('user-role');
  const userSelect       = document.getElementById('user-select');
  const userLabel        = document.getElementById('user-label');
  const plansContainer   = document.getElementById('plans-container');
  const feedbackSection  = document.getElementById('feedback-section');
  const feedbackForm     = document.getElementById('feedback-form');
  const feedbackMessage  = document.getElementById('feedback-message');

  const API_PROXY = 'https://tools.thekonese.com/proxy.php';
  const API_KEY   = 'buy_own_house_this_december';

  Promise.all([
    fetch(`${API_PROXY}?sheet=Runners&key=${API_KEY}`).then(r => r.json()),
    fetch(`${API_PROXY}?sheet=Coaches&key=${API_KEY}`).then(r => r.json()),
    fetch(`${API_PROXY}?sheet=Plans&key=${API_KEY}`).then(r => r.json()),
  ])
    .then(([runnersData, coachesData, plansData]) => {
      const processedRunners = runnersData.map((r, i) => ({ id: `r${i}`, name: r['Runner Name'] }));
      setRunners(processedRunners);

      let currentCoachName = '';
      const coachMap = {};

      coachesData.forEach(row => {
        const coachName = row['Coach Name']?.trim() || currentCoachName;
        if (!coachName) return;

        currentCoachName = coachName;

        const runnerName = row['Assigned Runners']?.trim();
        if (!coachMap[coachName]) {
          coachMap[coachName] = {
            id: `c${Object.keys(coachMap).length}`,
            name: coachName,
            assignedRunners: [],
          };
        }

        if (runnerName) {
          coachMap[coachName].assignedRunners.push(runnerName);
        }
      });

      const processedCoaches = Object.values(coachMap);
      setCoaches(processedCoaches);
      console.log('Processed coaches:', processedCoaches);

      const processedPlans = plansData.map(p => ({
        runnerName: p['Runner Name'],
        coach: p['Coach'],
        week: Number(p['Week']),
        day: p['Day'],
        activity: p['Activity'],
        notes: p['Notes'] || '',
        status: p['Status'] || '',
      }));
      setPlans(processedPlans);

      populateUserSelect(roleSelect.value);
      plansContainer.innerHTML = '<p>Please select a user to view plans.</p>';
      feedbackSection.hidden = true;
    })
    .catch(error => {
      console.error('Error loading data:', error);
      plansContainer.innerHTML = '<p>Error loading training plans.</p>';
    });

  function populateUserSelect(role) {
    userSelect.innerHTML = '';
    const list = role === 'runner' ? getRunners() : getCoaches();
    userLabel.textContent = role === 'runner' ? 'Select Runner:' : 'Select Coach:';

    const placeholderOption = document.createElement('option');
    placeholderOption.value = '';
    placeholderOption.textContent = '-- Select --';
    userSelect.appendChild(placeholderOption);

    list.forEach(user => {
      const option = document.createElement('option');
      option.value = user.id;
      option.textContent = user.name;
      userSelect.appendChild(option);
    });
  }

  function renderPlans(role, userId) {
    const plans = getPlans();
    const runners = getRunners();
    const coaches = getCoaches();

    plansContainer.innerHTML = '';

    if (!userId) {
      plansContainer.innerHTML = `<p>Please select a ${role} to view plans.</p>`;
      feedbackSection.hidden = true;
      return;
    }

    let filtered = [];

    if (role === 'runner') {
      const runner = runners.find(r => r.id === userId);
      if (!runner) return;
      filtered = plans.filter(p => p.runnerName === runner.name);
      feedbackSection.hidden = false;
    } else {
      const coach = coaches.find(c => c.id === userId);
      if (!coach) return;
      const assigned = coach.assignedRunners.map(r => r.toLowerCase());
      filtered = plans.filter(p =>
        assigned.includes(p.runnerName?.toLowerCase())
      );
      feedbackSection.hidden = true;
    }

    if (filtered.length === 0) {
      plansContainer.innerHTML = `
        <p>No training plans found for selected ${role}.</p>
        <p class="info-note">
          Coaches: ensure runners are assigned in the Coaches sheet.<br>
          Runners: your coach may not have assigned a plan yet.
        </p>`;
      return;
    }

    const showRunnerColumn = role === 'coach';
    const table = document.createElement('table');
    table.className = 'plans-table';

    table.innerHTML = `
      <thead>
        <tr>
          ${showRunnerColumn ? '<th>Runner</th>' : ''}
          <th>Week</th>
          <th>Day</th>
          <th>Activity</th>
          <th>Coach</th>
          <th>Notes</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        ${filtered.map(p => `
          <tr>
            ${showRunnerColumn ? `<td>${p.runnerName}</td>` : ''}
            <td>${p.week || '-'}</td>
            <td>${p.day || '-'}</td>
            <td class="${!p.activity ? 'text-muted italic' : ''}">${p.activity?.trim() || 'Not Assigned'}</td>
            <td class="${!p.coach ? 'text-muted italic' : ''}">${p.coach?.trim() || 'Unassigned'}</td>
            <td class="${!p.notes ? 'text-muted italic' : ''}">${p.notes?.trim() || '—'}</td>
            <td class="${!p.status ? 'text-muted italic' : ''}">${p.status?.trim() || 'Pending'}</td>
          </tr>`).join('')}
      </tbody>
    `;
    plansContainer.appendChild(table);
  }

  // Event listeners
  roleSelect.addEventListener('change', () => {
    populateUserSelect(roleSelect.value);
    plansContainer.innerHTML = '<p>Please select a user to view plans.</p>';
    feedbackSection.hidden = true;
  });

  userSelect.addEventListener('change', () => {
    renderPlans(roleSelect.value, userSelect.value);
  });

  // Feedback form
  feedbackForm.addEventListener('submit', e => {
    e.preventDefault();
    const feedbackText = document.getElementById('feedback-text').value.trim();
    const userId = userSelect.value;
    const runner = getRunners().find(r => r.id === userId);
    if (!feedbackText || !runner) return;

    const payload = {
      sheet: 'Feedback',
      key: API_KEY,
      'Runner Name': runner.name,
      Date: new Date().toLocaleDateString(),
      Feedback: feedbackText,
      'Coach Reply': ''
    };

    fetch(API_PROXY, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(res => res.json())
      .then(data => {
        if (data.status === 'success') {
          feedbackMessage.textContent = 'Thank you for your feedback!';
          feedbackForm.reset();
          setTimeout(() => feedbackMessage.textContent = '', 4000);
        } else {
          feedbackMessage.textContent = 'Failed to submit feedback.';
        }
      })
      .catch(err => {
        console.error('Feedback error:', err);
        feedbackMessage.textContent = 'Error sending feedback.';
      });
  });
});
