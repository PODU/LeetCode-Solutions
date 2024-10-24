/**
 * @param {number[][]} matrix
 * @param {number} numSelect
 * @return {number}
 */
// encode each row as a bitmask of the columns holding its 1s. Enumerate every
var maximumRows = function(matrix, numSelect) {
    const m = matrix.length, n = matrix[0].length;
    const rowMasks = matrix.map(row => {
        let mask = 0;
        for (let j = 0; j < n; j++) if (row[j] === 1) mask |= (1 << j);
        return mask;
    });
    const popcount = (x) => { let c = 0; while (x) { c += x & 1; x >>>= 1; } return c; };
    let best = 0;
    for (let sel = 0; sel < (1 << n); sel++) {
        if (popcount(sel) !== numSelect) continue;
        let covered = 0;
        for (const rm of rowMasks) if ((rm & sel) === rm) covered++;
        if (covered > best) best = covered;
    }
    return best;
};
