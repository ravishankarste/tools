function calculateAge() {
    const dobInput = document.getElementById('dob').value;
    const resultElement = document.getElementById('age-result');
    
    if (!dobInput) {
        resultElement.textContent = 'Please select a valid date of birth.';
        return;
    }

    const dob = new Date(dobInput);
    const today = new Date();

    let ageYears = today.getFullYear() - dob.getFullYear();
    const ageMonths = today.getMonth() - dob.getMonth();
    const ageDays = today.getDate() - dob.getDate();

    // Adjust for incomplete months
    if (ageMonths < 0 || (ageMonths === 0 && ageDays < 0)) {
        ageYears--;
    }

    resultElement.textContent = `You are ${ageYears} years old.`;
}
