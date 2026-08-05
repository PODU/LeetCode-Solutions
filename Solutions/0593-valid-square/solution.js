// compute all 6 pairwise squared distances

/**
 * @param {number[]} p1
 * @param {number[]} p2
 * @param {number[]} p3
 * @param {number[]} p4
 * @return {boolean}
 */
var validSquare = function(p1, p2, p3, p4) {
    const pts = [p1, p2, p3, p4];
    const dists = [];

    for (let i = 0; i < 4; i++) {
        for (let j = i + 1; j < 4; j++) {
            const dx = pts[i][0] - pts[j][0];
            const dy = pts[i][1] - pts[j][1];
            dists.push(dx * dx + dy * dy);
        }
    }

    dists.sort((a, b) => a - b);

    const side = dists[0];
    const diag = dists[5];

    if (side === 0) return false;
    if (side !== dists[1] || side !== dists[2] || side !== dists[3]) return false;
    if (diag !== dists[4]) return false;
    // diagonal^2 == 2 * side^2
    return diag === 2 * side;
};
