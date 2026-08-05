/**
 * @param {number[][]} mat
 * @param {number} target
 * @return {number}
 */
var minimizeTheDifference = function(mat, target) {
    let reach = new Uint8Array(1);
    reach[0] = 1;
    let maxSum = 0;
    for (const row of mat) {
        let rmax = 0;
        for (const v of row) if (v > rmax) rmax = v;
        const next = new Uint8Array(maxSum + rmax + 1);
        for (let s = 0; s <= maxSum; s++) {
            if (reach[s]) for (const v of row) next[s + v] = 1;
        }
        reach = next;
        maxSum += rmax;
    }
    let best = Infinity;
    for (let s = 0; s <= maxSum; s++) {
        if (reach[s]) {
            const d = Math.abs(s - target);
            if (d < best) best = d;
        }
    }
    return best;
};
