/**
 * @param {number[][]} points
 * @param {number} k
 * @return {number}
 */
var findMaxValueOfEquation = function(points, k) {
    const n = points.length;
    const idx = new Int32Array(n); // deque of point indices
    let head = 0, tail = 0, ans = -Infinity;
    for (let j = 0; j < n; j++) {
        const [x, y] = points[j];
        while (head < tail && x - points[idx[head]][0] > k) head++;
        if (head < tail) {
            const i = idx[head];
            ans = Math.max(ans, y + x + points[i][1] - points[i][0]);
        }
        while (head < tail) {
            const t = idx[tail - 1];
            if (points[t][1] - points[t][0] <= y - x) tail--; else break;
        }
        idx[tail++] = j;
    }
    return ans;
};
