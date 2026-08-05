/**
 * @param {number[][]} trips
 * @param {number} capacity
 * @return {boolean}
 */
// difference array over kilometers; prefix-sum and compare
var carPooling = function(trips, capacity) {
    const diff = new Array(1002).fill(0);
    for (const [num, from, to] of trips) {
        diff[from] += num;
        diff[to] -= num;
    }
    let load = 0;
    for (let km = 0; km <= 1000; km++) {
        load += diff[km];
        if (load > capacity) return false;
    }
    return true;
};
