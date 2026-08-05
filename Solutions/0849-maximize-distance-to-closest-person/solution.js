/**
 * @param {number[]} seats
 * @return {number}
 */
// single scan tracking the index of the previous occupied seat
var maxDistToClosest = function(seats) {
    const n = seats.length;
    let best = 0;
    let prev = -1;
    for (let i = 0; i < n; i++) {
        if (seats[i] === 1) {
            if (prev === -1) {
                best = i; // sit at the far left end
            } else {
                best = Math.max(best, (i - prev) >> 1);
            }
            prev = i;
        }
    }
    best = Math.max(best, n - 1 - prev); // far right end
    return best;
};
