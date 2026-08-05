/**
 * @param {number} numArrows
 * @param {number[]} aliceArrows
 * @return {number[]}
 */
// to win section k, Bob must shoot aliceArrows[k]+1 arrows there. Only
var maximumBobPoints = function(numArrows, aliceArrows) {
    let bestScore = -1, bestMask = 0, bestCost = 0;
    for (let mask = 0; mask < (1 << 11); mask++) {
        let cost = 0, score = 0;
        for (let k = 1; k <= 11; k++) {
            if (mask & (1 << (k - 1))) { cost += aliceArrows[k] + 1; score += k; }
        }
        if (cost <= numArrows && score > bestScore) { bestScore = score; bestMask = mask; bestCost = cost; }
    }
    const res = new Array(12).fill(0);
    for (let k = 1; k <= 11; k++) {
        if (bestMask & (1 << (k - 1))) res[k] = aliceArrows[k] + 1;
    }
    res[0] += numArrows - bestCost; // leftover arrows anywhere; section 0 is convenient
    return res;
};
