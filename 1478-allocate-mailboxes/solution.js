/**
 * @param {number[]} houses
 * @param {number} k
 * @return {number}
 */
var minDistance = function(houses, k) {
    const h = [...houses].sort((a, b) => a - b);
    const n = h.length;
    if (k >= n) return 0;
    const pre = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + h[i];
    const cost = (i, j) => {
        const mid = (i + j) >> 1;
        const left = h[mid] * (mid - i + 1) - (pre[mid + 1] - pre[i]);
        const right = (pre[j + 1] - pre[mid + 1]) - h[mid] * (j - mid);
        return left + right;
    };
    const INF = Infinity;
    let prev = new Array(n).fill(INF);
    for (let j = 0; j < n; j++) prev[j] = cost(0, j);
    for (let g = 2; g <= k; g++) {
        const cur = new Array(n).fill(INF);
        for (let j = g - 1; j < n; j++) {
            for (let i = g - 1; i <= j; i++) {
                const v = prev[i - 1] + cost(i, j);
                if (v < cur[j]) cur[j] = v;
            }
        }
        prev = cur;
    }
    return prev[n - 1];
};
