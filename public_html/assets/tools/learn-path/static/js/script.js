function generatePath() {
  const topic = document.getElementById('topicInput').value.trim();
  const resultsList = document.getElementById('resultsList');

  if (!topic) {
    alert("Please enter a topic to learn.");
    return;
  }

  resultsList.innerHTML = '<li>Loading...</li>';

  fetch('https://gregarious-hotteok-c77084.netlify.app/.netlify/functions/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ topic })
  })
  .then(response => response.json())
  .then(data => {
    console.log("📥 Fetched data:", data);
    resultsList.innerHTML = '';

    if (!Array.isArray(data.path) || data.path.length === 0) {
      resultsList.innerHTML = '<li>Sorry, no results found.</li>';
      return;
    }

    data.path.forEach(step => {
      const li = document.createElement('li');

      li.innerHTML = `
        <strong>${step.title}</strong>
        <ul>
          ${step.bullets.map(point => `<li>${point}</li>`).join("")}
        </ul>
        ${step.video && step.video.videoId ? `
          <iframe
            width="100%"
            height="315"
            src="https://www.youtube.com/embed/${step.video.videoId}"
            frameborder="0"
            allowfullscreen
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          ></iframe>
        ` : '<p>No video available</p>'}
      `;
      resultsList.appendChild(li);
    });
  })
  .catch(error => {
    console.error("❌ Fetch error:", error);
    resultsList.innerHTML = '<li>Something went wrong. Please try again later.</li>';
  });
}
