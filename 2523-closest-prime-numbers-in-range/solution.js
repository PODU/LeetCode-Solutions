/**
 * @param {number} left
 * @param {number} right
 * @return {number[]}
 */
var closestPrimes = function(left, right) {
    const isComposite = new Uint8Array(right + 1);
    isComposite[0] = 1;
    if (right >= 1) isComposite[1] = 1;
    for (let p = 2; p * p <= right; p++) {
        if (!isComposite[p]) {
            for (let m = p * p; m <= right; m += p) isComposite[m] = 1;
        }
    }
    let prev = -1, best = [-1, -1], bestGap = Infinity;
    for (let x = Math.max(2, left); x <= right; x++) {
        if (!isComposite[x]) {
            if (prev !== -1 && x - prev < bestGap) { bestGap = x - prev; best = [prev, x]; }
            prev = x;
        }
    }
    return best;
};
