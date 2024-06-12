/**
 * @param {number[][]} events
 * @return {number}
 */
// sort events by start time and build a suffix-max of values (best single
var maxTwoEvents = function(events) {
    events.sort((a, b) => a[0] - b[0]);
    const n = events.length;
    const starts = new Array(n);
    for (let i = 0; i < n; i++) starts[i] = events[i][0];
    const sufMax = new Array(n + 1).fill(0);
    for (let i = n - 1; i >= 0; i--) sufMax[i] = Math.max(sufMax[i + 1], events[i][2]);
    let ans = 0;
    for (const [s, e, v] of events) {
        let lo = 0, hi = n;
        while (lo < hi) { const mid = (lo + hi) >> 1; if (starts[mid] > e) hi = mid; else lo = mid + 1; }
        const best = v + sufMax[lo];
        if (best > ans) ans = best;
    }
    return ans;
};
