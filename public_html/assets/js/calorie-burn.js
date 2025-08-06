function calculateCaloriesBurned() {
    const weight = parseFloat(document.getElementById('weight').value);
    const activity = document.getElementById('activity').value;
    const duration = parseFloat(document.getElementById('duration').value);
    const resultElement = document.getElementById('calorie-result');

    // Validate inputs
    if (!weight || weight <= 0 || !duration || duration <= 0) {
        resultElement.textContent = 'Please enter valid weight and duration.';
        return;
    }

    // Activity MET values (Metabolic Equivalent of Task)
    const activityFactors = {
        running: 9.8,     // MET value for running
        cycling: 7.5,     // MET value for cycling
        swimming: 8.3,    // MET value for swimming
        walking: 3.8      // MET value for walking
    };

    // Calculate calories burned
    const metValue = activityFactors[activity];
    const caloriesBurned = (metValue * weight * (duration / 60)).toFixed(2);

    resultElement.textContent = `You burned approximately ${caloriesBurned} calories while ${activity} for ${duration} minutes.`;
}
