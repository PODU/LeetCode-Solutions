/**
 * @param {number[]} candidates
 * @return {number}
 */
var largestCombination = function(candidates) {
    let best = 0;
    for (let bit = 0; bit < 24; bit++) {
        let cnt = 0;
        for (const x of candidates) if (x & (1 << bit)) cnt++;
        if (cnt > best) best = cnt;
    }
    return best;
};
