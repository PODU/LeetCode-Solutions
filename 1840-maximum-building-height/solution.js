/**
 * @param {number} n
 * @param {number[][]} restrictions
 * @return {number}
 */
var maxBuilding = function(n, restrictions) {
    const r = [[1, 0], ...restrictions.map((x) => [x[0], x[1]])];
    if (!restrictions.some((x) => x[0] === n)) r.push([n, n - 1]);
    r.sort((a, b) => a[0] - b[0]);

    const m = r.length;
    // forward pass
    for (let i = 1; i < m; i++) {
        r[i][1] = Math.min(r[i][1], r[i - 1][1] + (r[i][0] - r[i - 1][0]));
    }
    // backward pass
    for (let i = m - 2; i >= 0; i--) {
        r[i][1] = Math.min(r[i][1], r[i + 1][1] + (r[i + 1][0] - r[i][0]));
    }

    let best = 0;
    for (let i = 0; i < m - 1; i++) {
        const hL = r[i][1], hR = r[i + 1][1], gap = r[i + 1][0] - r[i][0];
        const peak = Math.floor((hL + hR + gap) / 2);
        best = Math.max(best, peak);
    }
    // also consider the last constrained height itself
    best = Math.max(best, r[m - 1][1]);
    return best;
};
