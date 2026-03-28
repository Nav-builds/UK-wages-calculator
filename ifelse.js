function calculateNetPay(rate, hours) {
    // Validate inputs
    if (isNaN(rate) || isNaN(hours) || rate < 0 || hours < 0) {
        alert("Invalid input. Please enter valid positive numbers for rate and hours.");
        return null; // Return null to indicate an error
    }

    const weeklyPay = hours * rate;
    const annualPay = weeklyPay * 52;

    // Income Tax Calculation (simplified UK tax bands)
    const personalAllowance = 12570; // UK Personal Allowance for 2023/2024
    let taxableIncome = Math.max(0, annualPay - personalAllowance);
    let annualTax = 0;

    // Basic rate (20%)
    const basicRateThreshold = 37700;
    if (taxableIncome > 0) {
        const basicTaxable = Math.min(taxableIncome, basicRateThreshold);
        annualTax += basicTaxable * 0.20;
        taxableIncome -= basicTaxable;
    }

    // Higher rate (40%)
    const higherRateThreshold = 125140;
    if (taxableIncome > 0) {
        const higherTaxable = Math.min(taxableIncome, higherRateThreshold - basicRateThreshold);
        annualTax += higherTaxable * 0.40;
        taxableIncome -= higherTaxable;
    }

    // Additional rate (45%)
    if (taxableIncome > 0) {
        annualTax += taxableIncome * 0.45;
    }

    const weeklyTax = annualTax / 52;

    // National Insurance Calculation (simplified UK NI rates for 2023/2024)
    const niThresholdLower = 242; // Weekly Lower Earnings Limit
    const niThresholdUpper = 481; // Weekly Primary Threshold
    const niRateLower = 0.08;     // 8% on earnings between LEL and PT
    const niRateUpper = 0.02;     // 2% on earnings above PT

    let weeklyNI = 0;
    if (weeklyPay > niThresholdLower) {
        if (weeklyPay <= niThresholdUpper) {
            weeklyNI = (weeklyPay - niThresholdLower) * niRateLower;
        } else {
            weeklyNI = (niThresholdUpper - niThresholdLower) * niRateLower + (weeklyPay - niThresholdUpper) * niRateUpper;
        }
    }
    weeklyNI = Math.max(0, weeklyNI); // Ensure NI is not negative

    // Net Pay Calculation
    const netWeekly = weeklyPay - weeklyTax - weeklyNI;

    // Return results as an object
    return {
        weeklyPay: weeklyPay.toFixed(2),
        annualPay: annualPay.toFixed(2),
        annualTax: annualTax.toFixed(2),
        weeklyTax: weeklyTax.toFixed(2),
        weeklyNI: weeklyNI.toFixed(2),
        netWeekly: netWeekly.toFixed(2) // Net pay for ONE week
    };
}

// This function orchestrates the display of results in the HTML
function displayWages() {
    // Prompt user for hourly rate and hours worked ONCE
    let hourlyrateInput = prompt("Enter your hourly rate in £:");
    let hoursworkedInput = prompt("Enter the total weekly hours worked:"); // Changed prompt message

    // Convert inputs to floating-point numbers
    let rate = parseFloat(hourlyrateInput);
    let hours = parseFloat(hoursworkedInput);

    // Now call calculateNetPay and pass the validated inputs
    const wages = calculateNetPay(rate, hours); // Pass rate and hours here

    const totalDiv = document.getElementById("total");

    if (wages) { // Check if calculateNetPay returned valid results (not null)
        // Calculate 4 weeks of net pay
        const netWeeklyAmount = parseFloat(wages.netWeekly); // Convert netWeekly string back to a number
        const fourWeekNetPay = (netWeeklyAmount * 4).toFixed(2); // Calculate and format

        totalDiv.innerHTML = `
            <h2>Wages Calculation Results</h2>
            <p>Hourly Rate: £${isNaN(rate) ? 'N/A' : rate.toFixed(2)}</p>
            <p>Total Weekly Hours: ${isNaN(hours) ? 'N/A' : hours.toFixed(2)}</p> <!-- Changed display label -->
            <hr>
            <p>Gross Weekly Pay: £${wages.weeklyPay}</p>
            <p>Estimated Annual Gross Pay: £${wages.annualPay}</p>
            <p>Estimated Annual Income Tax: £${wages.annualTax}</p>
            <p>Estimated Weekly Income Tax: £${wages.weeklyTax}</p>
            <p>Estimated Weekly National Insurance: £${wages.weeklyNI}</p>
            <hr>
            <h3>Net Weekly Pay: £${wages.netWeekly}</h3>
            <h3>Estimated Net Pay for 4 Weeks: £${fourWeekNetPay}</h3>
        `;
    } else {
        // If calculateNetPay returned null (due to invalid input)
        // Make sure the error message is displayed if there's no output
        totalDiv.innerHTML = `<p style="color: red;">Calculation failed due to invalid input. Please check your entries and try again.</p>`;
    }
}