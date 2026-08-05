/**
 * @param {number[]} dist
 * @param {number[]} speed
 * @return {number}
 */
// each monster arrives at time dist/speed. Fire one shot per minute at
var eliminateMaximum = function(dist, speed) {
    const n = dist.length;
    const times = new Array(n);
    for (let i = 0; i < n; i++) times[i] = dist[i] / speed[i];
    times.sort((a, b) => a - b);
    for (let i = 0; i < n; i++) {
        if (times[i] <= i) return i; // monster reaches at/before the minute we could fire
    }
    return n;
};
