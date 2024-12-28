/**
 * @param {number[]} weights
 * @param {number} k
 * @return {number}
 */
var putMarbles = function(weights, k) {
    const n = weights.length;
    if (k === 1 || k === n) return 0;
    const pairs = [];
    for (let i = 0; i + 1 < n; i++) pairs.push(weights[i] + weights[i + 1]);
    pairs.sort((a, b) => a - b);
    const m = k - 1;
    let diff = 0;
    for (let i = 0; i < m; i++) {
        diff += pairs[pairs.length - 1 - i] - pairs[i];
    }
    return diff;
};
