/**
 * @param {number} x
 * @param {number} y
 * @param {number[][]} points
 * @return {number}
 */
var nearestValidPoint = function(x, y, points) {
    let best = -1, bestDist = Infinity;
    for (let i = 0; i < points.length; i++) {
        const [a, b] = points[i];
        if (a === x || b === y) {
            const dist = Math.abs(a - x) + Math.abs(b - y);
            if (dist < bestDist) { bestDist = dist; best = i; }
        }
    }
    return best;
};
