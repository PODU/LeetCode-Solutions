/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
// greedy left to right — extend the current substring as long as its numeric value stays
var minimumPartition = function(s, k) {
    let count = 1, cur = 0;
    for (const ch of s) {
        const d = ch.charCodeAt(0) - 48;
        if (d > k) return -1;
        if (cur * 10 + d <= k) cur = cur * 10 + d;
        else { count++; cur = d; }
    }
    return count;
};
