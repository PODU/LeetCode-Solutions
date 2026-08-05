/**
 * @param {number[][]} points
 * @return {number}
 */
var numberOfBoomerangs = function(points) {
    const n = points.length;
    let count = 0;
    for (let i = 0; i < n; i++) {
        const dist = new Map();
        const [xi, yi] = points[i];
        for (let j = 0; j < n; j++) {
            if (i === j) continue;
            const dx = xi - points[j][0];
            const dy = yi - points[j][1];
            const d = dx * dx + dy * dy;
            dist.set(d, (dist.get(d) || 0) + 1);
        }
        for (const m of dist.values()) count += m * (m - 1);
    }
    return count;
};
