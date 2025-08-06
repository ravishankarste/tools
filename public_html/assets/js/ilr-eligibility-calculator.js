document.addEventListener("DOMContentLoaded", function () {
    const visaDateInput = document.getElementById("visaDate");
    const visaTypeInput = document.getElementById("visaType");
    const resultBox = document.getElementById("result");

    function calculateILR() {
        const visaDate = new Date(visaDateInput.value);
        if (isNaN(visaDate)) {
            resultBox.textContent = "Please enter a valid visa issue date.";
            return;
        }

        let eligibilityPeriod;
        switch (visaTypeInput.value) {
            case "skilled_worker":
            case "spouse":
            case "investor":
                eligibilityPeriod = 5;
                break;
            case "long_residency":
                eligibilityPeriod = 10;
                break;
            default:
                resultBox.textContent = "Please select a valid visa type.";
                return;
        }

        const ilrDate = new Date(visaDate);
        ilrDate.setFullYear(ilrDate.getFullYear() + eligibilityPeriod);

        const earlyApplicationDate = new Date(ilrDate);
        earlyApplicationDate.setDate(ilrDate.getDate() - 28);

        const options = { day: "2-digit", month: "short", year: "numeric" };
        resultBox.innerHTML = `
    🗓️ <strong>Early Application Date:</strong> ${earlyApplicationDate.toLocaleDateString("en-GB", options)} <br>
    ℹ️ You can apply **up to 28 days before** your official ILR eligibility date. <br>
    📅 <strong>Official ILR Eligibility Date:</strong> ${ilrDate.toLocaleDateString("en-GB", options)}
`;

    }

    document.querySelector("button").addEventListener("click", calculateILR);
});