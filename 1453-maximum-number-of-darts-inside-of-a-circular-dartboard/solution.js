/**
 * @param {number[][]} darts
 * @param {number} r
 * @return {number}
 */
// an optimal circle can be assumed to pass through two points
var numPoints = function(darts, r) {
    const n = darts.length;
    const EPS = 1e-7;
    let best = 1;

    const countAt = (cx, cy) => {
        let count = 0;
        for (const [x, y] of darts) {
            const dx = x - cx, dy = y - cy;
            if (dx * dx + dy * dy <= r * r + EPS) count++;
        }
        return count;
    };

    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            const [x1, y1] = darts[i];
            const [x2, y2] = darts[j];
            const dx = x2 - x1, dy = y2 - y1;
            const d2 = dx * dx + dy * dy;
            if (d2 > 4 * r * r + EPS) continue;

            const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
            const h = Math.sqrt(Math.max(0, r * r - d2 / 4));
            const len = Math.sqrt(d2);
            const ux = -dy / len, uy = dx / len; // unit perpendicular

            best = Math.max(best,
                countAt(mx + ux * h, my + uy * h),
                countAt(mx - ux * h, my - uy * h));
        }
    }
    return best;
};
