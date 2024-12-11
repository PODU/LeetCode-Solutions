/**
 * @param {number[]} forts
 * @return {number}
 */
var captureForts = function(forts) {
    let best = 0, prev = -1; // prev = index of last non-zero
    for (let i = 0; i < forts.length; i++) {
        if (forts[i] === 0) continue;
        if (prev >= 0 && forts[prev] === -forts[i]) {
            best = Math.max(best, i - prev - 1);
        }
        prev = i;
    }
    return best;
};
