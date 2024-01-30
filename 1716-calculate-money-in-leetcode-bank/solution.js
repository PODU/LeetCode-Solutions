/**
 * @param {number} n
 * @return {number}
 */
var totalMoney = function(n) {
    const weeks = Math.floor(n / 7);
    const days = n % 7;
    let total = 28 * weeks + 7 * (weeks * (weeks - 1)) / 2;
    // partial week starts at weeks+1 and increments
    const start = weeks + 1;
    total += days * start + (days * (days - 1)) / 2;
    return total;
};
