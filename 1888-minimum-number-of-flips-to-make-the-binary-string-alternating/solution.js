/**
 * @param {string} s
 * @return {number}
 */
// rotations (move front char to back) are free; flips cost. Consider
var minFlips = function(s) {
    const n = s.length;
    let m = 0;
    for (let j = 0; j < n; j++) {
        const expected = (j % 2 === 0) ? '0' : '1';
        if (s[j] !== expected) m++;
    }
    let best = Math.min(m, n - m);
    for (let i = 1; i < n; i++) {
        // remove index i-1
        const outPos = i - 1;
        if (s[outPos % n] !== ((outPos % 2 === 0) ? '0' : '1')) m--;
        // add index i+n-1
        const inPos = i + n - 1;
        if (s[inPos % n] !== ((inPos % 2 === 0) ? '0' : '1')) m++;
        const cost = Math.min(m, n - m);
        if (cost < best) best = cost;
    }
    return best;
};
