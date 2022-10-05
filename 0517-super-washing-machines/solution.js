/**
 * @param {number[]} machines
 * @return {number}
 */
var findMinMoves = function(machines) {
    const n = machines.length;
    let total = 0;
    for (let i = 0; i < n; i++) total += machines[i];

    if (total % n !== 0) return -1;

    const avg = total / n;
    let ans = 0;
    let balance = 0; // running prefix sum of (machine - avg)

    for (let i = 0; i < n; i++) {
        const diff = machines[i] - avg;
        balance += diff;
        ans = Math.max(ans, Math.abs(balance), diff);
    }

    return ans;
};
