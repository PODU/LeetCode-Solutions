/**
 * @param {number} n
 * @param {number[]} ranges
 * @return {number}
 */
var minTaps = function(n, ranges) {
    const reach = new Array(n + 1).fill(0);
    for (let i = 0; i <= n; i++) {
        const left = Math.max(0, i - ranges[i]);
        reach[left] = Math.max(reach[left], i + ranges[i]);
    }

    let taps = 0;
    let end = 0; // covered so far
    let farthest = 0; // best reach using one more tap
    for (let i = 0; i <= n; i++) {
        if (i > farthest) return -1;
        if (i > end) {
            taps++;
            end = farthest;
        }
        farthest = Math.max(farthest, reach[i]);
    }
    return taps;
};
