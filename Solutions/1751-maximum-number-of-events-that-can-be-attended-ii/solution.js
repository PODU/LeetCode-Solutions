/**
 * @param {number[][]} events
 * @param {number} k
 * @return {number}
 */
var maxValue = function(events, k) {
    events.sort((a, b) => a[0] - b[0]);
    const n = events.length;
    const starts = events.map((e) => e[0]);

    // next[i] = first index p > i with starts[p] > events[i][1]
    const next = new Int32Array(n);
    for (let i = 0; i < n; i++) {
        const end = events[i][1];
        let lo = i + 1, hi = n;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (starts[mid] > end) hi = mid; else lo = mid + 1;
        }
        next[i] = lo;
    }

    const W = k + 1;
    const dp = new Float64Array((n + 1) * W);
    for (let i = n - 1; i >= 0; i--) {
        const base = i * W, skipBase = (i + 1) * W, takeBase = next[i] * W;
        const val = events[i][2];
        for (let j = 1; j < W; j++) {
            const skip = dp[skipBase + j];
            const take = val + dp[takeBase + (j - 1)];
            dp[base + j] = skip > take ? skip : take;
        }
    }
    return dp[0 * W + k];
};
