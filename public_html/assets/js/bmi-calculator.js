function calculateBMI() {
    const age = parseInt(document.getElementById('age').value);
    const height = parseFloat(document.getElementById('height').value);
    const heightUnit = document.getElementById('height-unit').value;
    const weight = parseFloat(document.getElementById('weight').value);
    const weightUnit = document.getElementById('weight-unit').value;
    const resultElement = document.getElementById('bmi-result');

    resultElement.innerHTML = ''; // Clear previous results

    // Input Validation
    if (!age || isNaN(age) || age < 2 || age > 120) {
        resultElement.textContent = 'Error: Please enter a valid age between 2 and 120.';
        return;
    }

    if (!height || isNaN(height) || height <= 0) {
        resultElement.textContent = `Error: Please enter a valid height in ${heightUnit}.`;
        return;
    }

    if (!weight || isNaN(weight) || weight <= 0) {
        resultElement.textContent = `Error: Please enter a valid weight in ${weightUnit}.`;
        return;
    }

    // Unit-specific validation for height
    if (heightUnit === 'cm' && (height < 50 || height > 250)) {
        resultElement.textContent =
            'Error: Height must be between 50cm and 250cm.';
        return;
    }

    if (heightUnit === 'in' && (height < 20 || height > 100)) {
        resultElement.innerHTML = `
            <p>Error: Height must be between 20 inches and 100 inches.</p>
            <p>Hint: Use our <a href="/converters.html">Converters</a> to convert height to inches.</p>
        `;
        return;
    }

    if (heightUnit === 'ft' && (height < 1.5 || height > 8)) {
        resultElement.innerHTML = `
            <p>Error: Height must be between 1.5 feet and 8 feet.</p>
            <p>Hint: Use our <a href="/converters.html">Converters</a> to convert height to feet.</p>
        `;
        return;
    }

    if (heightUnit === 'm' && (height < 0.5 || height > 2.5)) {
        resultElement.textContent =
            'Error: Height must be between 0.5 meters and 2.5 meters.';
        return;
    }

    // Unit-specific validation for weight
    if (weightUnit === 'kg' && (weight < 10 || weight > 300)) {
        resultElement.textContent =
            'Error: Weight must be between 10kg and 300kg.';
        return;
    }

    if (weightUnit === 'lb' && (weight < 22 || weight > 660)) {
        resultElement.innerHTML = `
            <p>Error: Weight must be between 22 pounds and 660 pounds.</p>
            <p>Hint: Use our <a href="/converters.html">Converters</a> to convert weight to pounds.</p>
        `;
        return;
    }

    // Convert height and weight to metric units
    const heightInMeters =
        heightUnit === 'cm'
            ? height / 100
            : heightUnit === 'm'
            ? height
            : heightUnit === 'ft'
            ? height * 0.3048
            : height * 0.0254;

    const weightInKg = weightUnit === 'kg' ? weight : weight * 0.453592;

    // Edge case validation for unrealistic height and weight combinations after conversion
    if (heightInMeters < 0.5 || heightInMeters > 2.5) {
        resultElement.textContent =
            'Error: Please enter a realistic height within the range of 50cm to 250cm.';
        return;
    }

    if (weightInKg < 10 || weightInKg > 300) {
        resultElement.textContent =
            'Error: Please enter a realistic weight within the range of 10kg to 300kg.';
        return;
    }

    // BMI Calculation
    const bmi = (weightInKg / (heightInMeters ** 2)).toFixed(2);

    // Determine BMI category
    let category = '';
    if (bmi < 18.5) {
        category = 'Underweight';
    } else if (bmi >= 18.5 && bmi < 25) {
        category = 'Normal';
    } else if (bmi >= 25 && bmi < 30) {
        category = 'Overweight';
    } else {
        category = 'Obesity';
    }

    // Display Results
    resultElement.innerHTML = `
        <p><strong>BMI:</strong> ${bmi} kg/m² (${category})</p>
        <p><strong>Healthy BMI Range:</strong> 18.5 - 25 kg/m²</p>
    `;
}