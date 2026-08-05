/**
 * @param {number[]} cardPoints
 * @param {number} k
 * @return {number}
 */
var maxScore = function(cardPoints, k) {
    const n = cardPoints.length;
    const total = cardPoints.reduce((a, b) => a + b, 0);
    const window = n - k;
    if (window === 0) return total;

    let sum = 0;
    let minWindow = Infinity;
    for (let i = 0; i < n; i++) {
        sum += cardPoints[i];
        if (i >= window) sum -= cardPoints[i - window];
        if (i >= window - 1) minWindow = Math.min(minWindow, sum);
    }
    return total - minWindow;
};
