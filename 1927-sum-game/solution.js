/**
 * @param {string} num
 * @return {boolean}
 */
var sumGame = function(num) {
    const n = num.length, half = n / 2;
    let leftSum = 0, rightSum = 0, qLeft = 0, qRight = 0;
    for (let i = 0; i < n; i++) {
        const ch = num[i];
        const isLeft = i < half;
        if (ch === '?') { if (isLeft) qLeft++; else qRight++; }
        else { const d = ch.charCodeAt(0) - 48; if (isLeft) leftSum += d; else rightSum += d; }
    }
    if ((qLeft + qRight) % 2 === 1) return true; // alice gets the last, free move
    // bob wins iff the forced 9-per-pair contribution exactly balances the sums
    return 9 * (qLeft - qRight) !== 2 * (rightSum - leftSum);
};
