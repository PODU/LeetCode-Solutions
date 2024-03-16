/**
 * @param {number[][]} points
 * @param {number[][]} queries
 * @return {number[]}
 */
var countPoints = function(points, queries) {
    return queries.map(([cx, cy, r]) => {
        const r2 = r * r;
        let count = 0;
        for (const [px, py] of points) {
            const dx = px - cx, dy = py - cy;
            if (dx * dx + dy * dy <= r2) count++;
        }
        return count;
    });
};
