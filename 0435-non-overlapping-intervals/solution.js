/**
 * @param {number[][]} intervals
 * @return {number}
 */
// sort intervals by end ascending
var eraseOverlapIntervals = function(intervals) {
    const n = intervals.length;
    if (n === 0) return 0;

    intervals.sort((a, b) => a[1] - b[1]);

    let kept = 1;
    let lastEnd = intervals[0][1];

    for (let i = 1; i < n; i++) {
        if (intervals[i][0] >= lastEnd) {
            kept++;
            lastEnd = intervals[i][1];
        }
    }

    return n - kept;
};
