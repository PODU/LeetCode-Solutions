/**
 * @param {number} num
 * @return {string}
 */
var numberToWords = function(num) {
    if (num === 0) return "Zero";

    const ones = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven",
        "Eight", "Nine"];
    const teens = ["Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen",
        "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
    const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty",
        "Seventy", "Eighty", "Ninety"];

    const spellGroup = function(n) {
        const parts = [];
        if (n >= 100) {
            parts.push(ones[Math.floor(n / 100)], "Hundred");
            n %= 100;
        }
        if (n >= 20) {
            parts.push(tens[Math.floor(n / 10)]);
            n %= 10;
        } else if (n >= 10) {
            parts.push(teens[n - 10]);
            n = 0;
        }
        if (n > 0) parts.push(ones[n]);
        return parts.join(" ");
    };

    const scales = ["Billion", "Million", "Thousand", ""];
    const groups = [
        Math.floor(num / 1000000000) % 1000,
        Math.floor(num / 1000000) % 1000,
        Math.floor(num / 1000) % 1000,
        num % 1000
    ];

    const words = [];
    for (let i = 0; i < groups.length; i++) {
        if (groups[i] === 0) continue;
        words.push(spellGroup(groups[i]));
        if (scales[i]) words.push(scales[i]);
    }

    return words.join(" ").trim();
};
