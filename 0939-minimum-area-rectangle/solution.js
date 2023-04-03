/**
 * @param {number[][]} points
 * @return {number}
 */
var minAreaRect = function(points) {
    const seen = new Set(points.map(([x, y]) => x * 40001 + y));

    let best = Infinity;
    for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
            const [x1, y1] = points[i];
            const [x2, y2] = points[j];
            if (x1 === x2 || y1 === y2) continue; // not a diagonal
            if (seen.has(x1 * 40001 + y2) && seen.has(x2 * 40001 + y1)) {
                const area = Math.abs(x1 - x2) * Math.abs(y1 - y2);
                if (area < best) best = area;
            }
        }
    }
    return best === Infinity ? 0 : best;
};
