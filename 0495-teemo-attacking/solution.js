/**
 * @param {number[]} timeSeries
 * @param {number} duration
 * @return {number}
 */
var findPoisonedDuration = function(timeSeries, duration) {
    const n = timeSeries.length;
    if (n === 0) return 0;

    let total = 0;
    for (let i = 1; i < n; i++) {
        total += Math.min(timeSeries[i] - timeSeries[i - 1], duration);
    }
    return total + duration;
};
