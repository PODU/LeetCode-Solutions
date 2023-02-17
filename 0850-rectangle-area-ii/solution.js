/**
 * @param {number[][]} rectangles
 * @return {number}
 */
// coordinate compression. Collect all distinct x and y coordinates,
var rectangleArea = function(rectangles) {
    const MOD = 1000000007n;

    const xsSet = new Set(), ysSet = new Set();
    for (const [x1, y1, x2, y2] of rectangles) {
        xsSet.add(x1); xsSet.add(x2);
        ysSet.add(y1); ysSet.add(y2);
    }
    const xs = [...xsSet].sort((a, b) => a - b);
    const ys = [...ysSet].sort((a, b) => a - b);
    const xi = new Map(xs.map((v, i) => [v, i]));
    const yi = new Map(ys.map((v, i) => [v, i]));

    const covered = Array.from({ length: xs.length - 1 }, () => new Uint8Array(ys.length - 1));
    for (const [x1, y1, x2, y2] of rectangles) {
        const a = xi.get(x1), b = xi.get(x2);
        const c = yi.get(y1), d = yi.get(y2);
        for (let i = a; i < b; i++) {
            for (let j = c; j < d; j++) {
                covered[i][j] = 1;
            }
        }
    }

    let total = 0n;
    for (let i = 0; i + 1 < xs.length; i++) {
        const w = BigInt(xs[i + 1] - xs[i]);
        for (let j = 0; j + 1 < ys.length; j++) {
            if (covered[i][j]) {
                total = (total + w * BigInt(ys[j + 1] - ys[j])) % MOD;
            }
        }
    }
    return Number(total);
};
