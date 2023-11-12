/**
 * @param {number[][]} positions
 * @return {number}
 */
var getMinDistSum = function(positions) {
    const n = positions.length;
    let cx = 0, cy = 0;
    for (const [x, y] of positions) { cx += x; cy += y; }
    cx /= n; cy /= n;
    const EPS = 1e-9;
    for (let iter = 0; iter < 10000; iter++) {
        let nx = 0, ny = 0, den = 0;
        for (const [x, y] of positions) {
            const d = Math.hypot(cx - x, cy - y) + EPS;
            nx += x / d;
            ny += y / d;
            den += 1 / d;
        }
        nx /= den; ny /= den;
        if (Math.abs(nx - cx) < 1e-8 && Math.abs(ny - cy) < 1e-8) { cx = nx; cy = ny; break; }
        cx = nx; cy = ny;
    }
    let sum = 0;
    for (const [x, y] of positions) sum += Math.hypot(cx - x, cy - y);
    return sum;
};
