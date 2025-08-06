// DOM elements
const imageInput = document.getElementById('imageUpload');
const canvas = document.getElementById('canvasOutput');
const ctx = canvas.getContext('2d');
const analyzeButton = document.getElementById('analyzeButton');
const resultsDiv = document.getElementById('results');

// Temporary image element
const imageElement = new Image();

// Load FaceMesh from CDN
const faceMesh = new FaceMesh({
  locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`
});

faceMesh.setOptions({
  maxNumFaces: 1,
  refineLandmarks: true,
  minDetectionConfidence: 0.5,
  minTrackingConfidence: 0.5
});

faceMesh.onResults(onResults);

// File upload
imageInput.addEventListener('change', () => {
  const file = imageInput.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    imageElement.onload = () => {
      canvas.width = imageElement.width;
      canvas.height = imageElement.height;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(imageElement, 0, 0);
      analyzeButton.disabled = false;
    };
    imageElement.src = reader.result;
  };
  reader.readAsDataURL(file);
});

// Analyze click
analyzeButton.addEventListener('click', () => {
  resultsDiv.innerText = 'Analyzing...';
  resultsDiv.innerHTML = '';
  faceMesh.send({ image: imageElement });
});

// Handle results
function onResults(results) {
  if (!results.multiFaceLandmarks || results.multiFaceLandmarks.length === 0) {
    resultsDiv.innerText = 'No face detected.';
    return;
  }

  ctx.drawImage(imageElement, 0, 0, canvas.width, canvas.height);

  for (const landmarks of results.multiFaceLandmarks) {
    drawConnectors(ctx, landmarks, FACEMESH_TESSELATION, { color: '#00FF00', lineWidth: 1 });
    drawConnectors(ctx, landmarks, FACEMESH_FACE_OVAL, { color: '#FF0000', lineWidth: 2 });
    drawConnectors(ctx, landmarks, FACEMESH_LIPS, { color: '#0000FF', lineWidth: 2 });
  }

  const lm = results.multiFaceLandmarks[0];

  const metrics = [
    {
      label: 'Symmetry Score',
      value: calculateSymmetry(lm),
      tooltip: 'Measures how balanced the left and right sides of your face are.'
    },
    {
      label: 'Golden Ratio Score',
      value: calculateGoldenRatio(lm),
      tooltip: 'How closely your facial proportions match the golden ratio (≈1.618).'
    },
    {
      label: 'Facial Proportions Score',
      value: calculateFacialProportions(lm),
      tooltip: 'Ideal vertical thirds: hairline–eyebrows, eyebrows–nose, nose–chin.'
    },
    {
      label: 'Eye Size/Spacing Score',
      value: calculateEyeSpacing(lm),
      tooltip: 'Spacing between eyes should ideally match one eye width.'
    },
    {
      label: 'Jawline Angle Score',
      value: calculateJawlineAngleScore(lm),
      tooltip: 'Measures the jawline angle. Ideal is around 75°.'
    }
  ];

metrics.forEach(metric => {
  const div = document.createElement('div');
  div.style.marginTop = '8px';
  div.style.fontWeight = 'normal';
  div.style.color = 'darkblue';

  // Inject custom-styled tooltip
  div.innerHTML = `
    ${metric.label}: ${metric.value.toFixed(2)} / 100
    <span class="tooltip" style="margin-left: 4px;">ℹ️
      <span class="tooltiptext">${metric.tooltip}</span>
    </span>
  `;

  resultsDiv.appendChild(div);
});
}

// Symmetry score
function calculateSymmetry(landmarks) {
  const mirrorIndices = [
    [33, 263], [133, 362], [160, 387], [158, 385], [153, 380],
    [144, 373], [398, 71], [61, 291], [78, 308], [191, 415],
    [80, 310], [81, 311], [82, 312], [13, 14]
  ];
  let totalDiff = 0;
  mirrorIndices.forEach(([l, r]) => {
    const left = landmarks[l], right = landmarks[r];
    if (left && right) {
      const dx = Math.abs(left.x - (1 - right.x));
      const dy = Math.abs(left.y - right.y);
      totalDiff += dx + dy;
    }
  });
  const avg = totalDiff / mirrorIndices.length;
  return Math.max(0, 100 - avg * 1000);
}

// Golden Ratio score
function calculateGoldenRatio(landmarks) {
  const dist = (a, b) =>
    Math.sqrt(Math.pow(landmarks[a].x - landmarks[b].x, 2) + Math.pow(landmarks[a].y - landmarks[b].y, 2));
  const eyeToChin = dist(168, 152);
  const noseToChin = dist(1, 152);
  const ideal = 1.618;
  const actual = eyeToChin / noseToChin;
  const diff = Math.abs(actual - ideal);
  return Math.max(0, 100 - diff * 100);
}

// Facial thirds score
function calculateFacialProportions(landmarks) {
  const top = landmarks[10].y;
  const brow = (landmarks[70].y + landmarks[300].y) / 2;
  const nose = landmarks[2].y;
  const chin = landmarks[152].y;
  const t1 = brow - top;
  const t2 = nose - brow;
  const t3 = chin - nose;
  const avg = (t1 + t2 + t3) / 3;
  const diff = Math.abs(t1 - avg) + Math.abs(t2 - avg) + Math.abs(t3 - avg);
  return Math.max(0, 100 - diff * 1000);
}

// Eye spacing score
function calculateEyeSpacing(landmarks) {
  const dist = (a, b) =>
    Math.sqrt(Math.pow(landmarks[a].x - landmarks[b].x, 2) + Math.pow(landmarks[a].y - landmarks[b].y, 2));
  const eyeWidth = dist(33, 133);
  const spacing = dist(133, 362);
  const ratio = spacing / eyeWidth;
  const diff = Math.abs(ratio - 1);
  return Math.max(0, 100 - diff * 100);
}

// Jawline angle score
function calculateJawlineAngleScore(landmarks) {
  const angleBetween = (a, b, c) => {
    const ab = [b.x - a.x, b.y - a.y];
    const cb = [b.x - c.x, b.y - c.y];
    const dot = ab[0]*cb[0] + ab[1]*cb[1];
    const abMag = Math.sqrt(ab[0]**2 + ab[1]**2);
    const cbMag = Math.sqrt(cb[0]**2 + cb[1]**2);
    const angle = Math.acos(dot / (abMag * cbMag));
    return angle * (180 / Math.PI);
  };
  const leftJaw = landmarks[234], chin = landmarks[152], rightJaw = landmarks[454];
  const angle = angleBetween(leftJaw, chin, rightJaw);
  const diff = Math.abs(angle - 75);
  return Math.max(0, 100 - diff);
}
