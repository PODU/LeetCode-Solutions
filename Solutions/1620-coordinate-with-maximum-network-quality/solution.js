/**
 * @param {number[][]} towers
 * @param {number} radius
 * @return {number[]}
 */
var bestCoordinate = function(towers, radius) {
    let bestX = 0, bestY = 0, bestQ = 0;
    const r2 = radius * radius;
    for (let x = 0; x <= 50; x++) {
        for (let y = 0; y <= 50; y++) {
            let q = 0;
            for (const [tx, ty, tq] of towers) {
                const d2 = (x - tx) ** 2 + (y - ty) ** 2;
                if (d2 <= r2) q += Math.floor(tq / (1 + Math.sqrt(d2)));
            }
            if (q > bestQ) { bestQ = q; bestX = x; bestY = y; }
        }
    }
    return [bestX, bestY];
};
