/**
 * @param {number[][]} intervals
 * @return {number[]}
 */
// build an array of [start, originalIndex] and sort it by start
var findRightInterval = function(intervals) {
    const n = intervals.length;
    const starts = new Array(n);
    for (let i = 0; i < n; i++) {
        starts[i] = [intervals[i][0], i];
    }
    starts.sort((a, b) => a[0] - b[0]);

    const res = new Array(n);
    for (let i = 0; i < n; i++) {
        const target = intervals[i][1];
        let lo = 0;
        let hi = n;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (starts[mid][0] >= target) {
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }
        res[i] = lo < n ? starts[lo][1] : -1;
    }

    return res;
};
