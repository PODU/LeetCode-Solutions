/**
 * @param {number[]} time
 * @return {number}
 */
// bucket durations by mod 60; pair residue r with 60 - r seen so
var numPairsDivisibleBy60 = function(time) {
    const counts = new Array(60).fill(0);
    let pairs = 0;
    for (const t of time) {
        const r = t % 60;
        pairs += counts[(60 - r) % 60];
        counts[r]++;
    }
    return pairs;
};
