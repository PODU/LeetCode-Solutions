/**
 * @param {number} start
 * @param {number} goal
 * @return {number}
 */
var minBitFlips = function(start, goal) {
    let x = start ^ goal, cnt = 0;
    while (x) { cnt += x & 1; x >>>= 1; }
    return cnt;
};
