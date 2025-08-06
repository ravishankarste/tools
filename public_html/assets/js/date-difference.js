function calculateDateDifference() {
    const startDateInput = document.getElementById('start-date').value;
    const endDateInput = document.getElementById('end-date').value;
    const resultElement = document.getElementById('date-difference-result');

    if (!startDateInput || !endDateInput) {
        resultElement.textContent = 'Please select both start and end dates.';
        return;
    }

    const startDate = new Date(startDateInput);
    const endDate = new Date(endDateInput);

    if (endDate < startDate) {
        resultElement.textContent = 'End date must be after start date.';
        return;
    }

    const diffTime = Math.abs(endDate - startDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const diffMonths = endDate.getMonth() - startDate.getMonth() + 12 * (endDate.getFullYear() - startDate.getFullYear());
    const diffYears = Math.floor(diffMonths / 12);

    resultElement.textContent = `Difference: ${diffYears} years, ${diffMonths % 12} months, and ${diffDays} days.`;
}
