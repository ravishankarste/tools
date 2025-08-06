document.getElementById('calculate').addEventListener('click', function () {
    const amount = parseFloat(document.getElementById('amount').value);
    const interestRate = parseFloat(document.getElementById('interest').value) / 100; // Convert % to decimal
    const years = parseFloat(document.getElementById('years').value);

    if (amount > 0 && interestRate > 0 && years > 0) {
        const monthlyRate = interestRate / 12;
        const totalPayments = years * 12;

        let monthlyPayment = (amount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -totalPayments));
        const totalRepayable = monthlyPayment * totalPayments;
        const totalInterest = totalRepayable - amount;

        // Ensure the result elements exist before updating
        document.getElementById("payment").innerText = `£${monthlyPayment.toFixed(2)}`;

        let resultBox = document.querySelector(".result-box");
        resultBox.innerHTML = `
            <p>Monthly Payment: <span id="payment">£${monthlyPayment.toFixed(2)}</span></p>
            <p>Total Interest Payable: <span id="interest-payable">£${totalInterest.toFixed(2)}</span></p>
            <p>Total Repayable Amount: <span id="total-repayable">£${totalRepayable.toFixed(2)}</span></p>
        `;
    } else {
        let resultBox = document.querySelector(".result-box");
        resultBox.innerHTML = "<p>Please enter valid values for loan amount, interest, and years.</p>";
    }
});