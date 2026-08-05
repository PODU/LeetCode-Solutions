/**
 * @param {number[][]} points
 * @return {number}
 */
var minAreaFreeRect = function(points) {
    const n = points.length;
    const groups = new Map(); // "cx,cy,d2" -> array of [i, j]

    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            const [x1, y1] = points[i];
            const [x2, y2] = points[j];
            const key = (x1 + x2) + ',' + (y1 + y2) + ',' +
                        ((x1 - x2) ** 2 + (y1 - y2) ** 2);
            if (!groups.has(key)) groups.set(key, []);
            groups.get(key).push([i, j]);
        }
    }

    let best = Infinity;
    for (const pairs of groups.values()) {
        for (let a = 0; a < pairs.length; a++) {
            for (let b = a + 1; b < pairs.length; b++) {
                const [p, q] = pairs[a];
                const [r] = pairs[b];
                const side1 = Math.hypot(points[p][0] - points[r][0], points[p][1] - points[r][1]);
                const side2 = Math.hypot(points[q][0] - points[r][0], points[q][1] - points[r][1]);
                const area = side1 * side2;
                if (area < best) best = area;
            }
        }
    }
    return best === Infinity ? 0 : best;
};
