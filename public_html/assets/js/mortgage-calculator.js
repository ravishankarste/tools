function calculateMortgage() {
    const purchasePrice = parseFloat(document.getElementById('purchase-price').value);
    const deposit = parseFloat(document.getElementById('deposit').value);
    const depositType = document.getElementById('deposit-type').value; // Flat or Percentage
    const loanTerm = parseInt(document.getElementById('loan-term').value);
    const interestRate = parseFloat(document.getElementById('interest-rate').value);
    const resultElement = document.getElementById('mortgage-result');
    const tableBody = document.querySelector("#amortization-table tbody");

    resultElement.innerHTML = ''; // Clear previous results
    tableBody.innerHTML = ''; // Clear previous amortization data

    // Validate inputs
    if (isNaN(purchasePrice) || purchasePrice <= 0) {
        resultElement.textContent = 'Please enter a valid purchase price.';
        return;
    }
    if (isNaN(deposit) || deposit < 0) {
        resultElement.textContent = 'Please enter a valid deposit.';
        return;
    }
    if (isNaN(loanTerm) || loanTerm <= 0) {
        resultElement.textContent = 'Please enter a valid loan term.';
        return;
    }
    if (isNaN(interestRate) || interestRate <= 0 || interestRate > 100) {
        resultElement.textContent = 'Please enter a valid interest rate.';
        return;
    }

    // Determine deposit amount based on type
    const depositAmount =
        depositType === 'percentage'
            ? purchasePrice * (deposit / 100) // Convert percentage to value
            : deposit; // Flat amount

    // Calculate loan amount
    const loanAmount = purchasePrice - depositAmount;

    if (loanAmount <= 0) {
        resultElement.textContent = 'The deposit cannot exceed or equal the purchase price.';
        return;
    }

    // Calculate monthly payment
    const monthlyInterestRate = (interestRate / 100) / 12; // Convert APR to monthly rate
    const numPayments = loanTerm * 12;
    const monthlyPayment =
        (loanAmount * monthlyInterestRate) /
        (1 - Math.pow(1 + monthlyInterestRate, -numPayments));

    // Display results
    resultElement.innerHTML = `
        <p><strong>Loan Amount:</strong> £${loanAmount.toFixed(2)}</p>
        <p><strong>Monthly Payment:</strong> £${monthlyPayment.toFixed(2)}</p>
        <p><strong>Total Payment Over Loan Term:</strong> £${(monthlyPayment * numPayments).toFixed(2)}</p>
    `;

    generateAmortizationTable(loanAmount, monthlyInterestRate, numPayments, monthlyPayment);
}

function generateAmortizationTable(loanAmount, monthlyInterestRate, numPayments, monthlyPayment) {
    let tableBody = document.querySelector("#amortization-table tbody");
    tableBody.innerHTML = "";

    let balance = loanAmount;
    for (let i = 1; i <= numPayments; i++) {
        let interestPaid = balance * monthlyInterestRate;
        let principalPaid = monthlyPayment - interestPaid;
        balance -= principalPaid;

        let row = `<tr>
            <td>${i}</td>
            <td>£${principalPaid.toFixed(2)}</td>
            <td>£${interestPaid.toFixed(2)}</td>
            <td>£${balance.toFixed(2)}</td>
        </tr>`;
        tableBody.innerHTML += row;

        if (balance < 0) balance = 0;
    }
}
