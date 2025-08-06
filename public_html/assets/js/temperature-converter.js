function convertTemperature() {
    const temperature = parseFloat(document.getElementById('temperature').value);
    const fromUnit = document.getElementById('from-unit').value;
    const toUnit = document.getElementById('to-unit').value;
    const resultElement = document.getElementById('temperature-result');

    if (isNaN(temperature)) {
        resultElement.textContent = 'Please enter a valid temperature.';
        return;
    }

    let convertedTemp;

    if (fromUnit === toUnit) {
        convertedTemp = temperature;
    } else if (fromUnit === 'celsius' && toUnit === 'fahrenheit') {
        convertedTemp = (temperature * 9/5) + 32;
    } else if (fromUnit === 'celsius' && toUnit === 'kelvin') {
        convertedTemp = temperature + 273.15;
    } else if (fromUnit === 'fahrenheit' && toUnit === 'celsius') {
        convertedTemp = (temperature - 32) * 5/9;
    } else if (fromUnit === 'fahrenheit' && toUnit === 'kelvin') {
        convertedTemp = ((temperature - 32) * 5/9) + 273.15;
    } else if (fromUnit === 'kelvin' && toUnit === 'celsius') {
        convertedTemp = temperature - 273.15;
    } else if (fromUnit === 'kelvin' && toUnit === 'fahrenheit') {
        convertedTemp = ((temperature - 273.15) * 9/5) + 32;
    }

    resultElement.textContent = `Result: ${convertedTemp.toFixed(2)} ${toUnit}`;
}
