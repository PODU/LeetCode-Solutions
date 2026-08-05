/**
 * @param {number[][]} intervals
 * @param {number[]} newInterval
 * @return {number[][]}
 */
var insert = function(intervals, newInterval) {
    const res = [];
    const n = intervals.length;
    let i = 0;
    let [start, end] = newInterval;

    // intervals strictly before newInterval (no overlap)
    while (i < n && intervals[i][1] < start) {
        res.push(intervals[i]);
        i++;
    }

    while (i < n && intervals[i][0] <= end) {
        start = Math.min(start, intervals[i][0]);
        end = Math.max(end, intervals[i][1]);
        i++;
    }
    res.push([start, end]);

    // intervals strictly after newInterval
    while (i < n) {
        res.push(intervals[i]);
        i++;
    }

    return res;
};
