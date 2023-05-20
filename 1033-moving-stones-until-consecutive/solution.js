/**
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number[]}
 */
// sort. Max = total interior slack (z - x - 2). Min: 0 if already
var numMovesStones = function(a, b, c) {
    const [x, y, z] = [a, b, c].sort((p, q) => p - q);
    const g1 = y - x - 1;
    const g2 = z - y - 1;

    const max = g1 + g2;
    let min;
    if (g1 === 0 && g2 === 0) min = 0;
    else if (g1 <= 1 || g2 <= 1) min = 1;
    else min = 2;

    return [min, max];
};
