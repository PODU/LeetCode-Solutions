/**
 * @param {number[][]} brackets
 * @param {number} income
 * @return {number}
 */
// walk the brackets, taxing each slice of income between the previous upper
var calculateTax = function(brackets, income) {
    let tax = 0, prev = 0;
    for (const [upper, percent] of brackets) {
        if (income <= prev) break;
        const taxed = Math.min(income, upper) - prev;
        tax += taxed * percent / 100;
        prev = upper;
    }
    return tax;
};
