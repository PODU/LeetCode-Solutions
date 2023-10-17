/**
 * @param {number[]} cost
 * @param {number} target
 * @return {string}
 */
var largestNumber = function(cost, target) {
    const NEG = -1e9;
    const maxLen = new Array(target + 1).fill(NEG);
    maxLen[0] = 0;
    for (let t = 1; t <= target; t++) {
        for (let d = 0; d < 9; d++) {
            if (t >= cost[d]) {
                maxLen[t] = Math.max(maxLen[t], maxLen[t - cost[d]] + 1);
            }
        }
    }
    if (maxLen[target] < 0) return '0';

    let out = '';
    let t = target;
    while (t > 0) {
        for (let d = 8; d >= 0; d--) {
            if (t >= cost[d] && maxLen[t - cost[d]] === maxLen[t] - 1) {
                out += String(d + 1);
                t -= cost[d];
                break;
            }
        }
    }
    return out;
};
