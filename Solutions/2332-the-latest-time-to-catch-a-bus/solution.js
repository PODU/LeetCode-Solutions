/**
 * @param {number[]} buses
 * @param {number[]} passengers
 * @param {number} capacity
 * @return {number}
 */
var latestTimeCatchTheBus = function(buses, passengers, capacity) {
    buses.sort((a, b) => a - b);
    passengers.sort((a, b) => a - b);
    const taken = new Set(passengers);
    let j = 0, ans = 0;
    for (let i = 0; i < buses.length; i++) {
        let c = capacity;
        while (j < passengers.length && passengers[j] <= buses[i] && c > 0) { j++; c--; }
        if (i === buses.length - 1) {
            ans = c > 0 ? buses[i] : passengers[j - 1];
        }
    }
    while (taken.has(ans)) ans--;
    return ans;
};
