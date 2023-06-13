/**
 * @param {number[][]} bookings
 * @param {number} n
 * @return {number[]}
 */
var corpFlightBookings = function(bookings, n) {
    const out = new Array(n + 1).fill(0);
    for (const [first, last, seats] of bookings) {
        out[first - 1] += seats;
        out[last] -= seats;
    }
    for (let i = 1; i < n; i++) out[i] += out[i - 1];
    out.pop();
    return out;
};
