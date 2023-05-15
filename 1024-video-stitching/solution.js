/**
 * @param {number[][]} clips
 * @param {number} time
 * @return {number}
 */
// greedy interval covering. For each position, precompute the
var videoStitching = function(clips, time) {
    const reach = new Array(time + 1).fill(0);
    for (const [start, end] of clips) {
        if (start <= time) {
            reach[start] = Math.max(reach[start], end);
        }
    }

    let count = 0;
    let curEnd = 0;
    let farthest = 0;
    let i = 0;
    while (curEnd < time) {
        while (i <= curEnd && i <= time) {
            farthest = Math.max(farthest, reach[i]);
            i++;
        }
        if (farthest <= curEnd) return -1; // stuck
        curEnd = farthest;
        count++;
    }
    return count;
};
