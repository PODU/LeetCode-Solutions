/**
 * @param {number[][]} rectangles
 * @param {number[][]} points
 * @return {number[]}
 */
// heights are small (<= 100). Bucket rectangle lengths by height, and sort
var countRectangles = function(rectangles, points) {
    const MAXH = 100;
    const byH = Array.from({ length: MAXH + 1 }, () => []);
    for (const [l, h] of rectangles) byH[h].push(l);
    for (let h = 1; h <= MAXH; h++) byH[h].sort((a, b) => a - b);

    const countGE = (arr, x) => {
        let lo = 0, hi = arr.length;
        while (lo < hi) { const mid = (lo + hi) >> 1; if (arr[mid] >= x) hi = mid; else lo = mid + 1; }
        return arr.length - lo;
    };

    return points.map(([x, y]) => {
        let total = 0;
        for (let h = y; h <= MAXH; h++) total += countGE(byH[h], x);
        return total;
    });
};
