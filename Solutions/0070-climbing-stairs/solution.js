/**
 * @param {number} n
 * @return {number}
 */
// number of distinct ways to reach step n taking 1 or 2 steps at a time
var climbStairs = function(n) {
    let prev = 1;
    let curr = 1;
    for (let i = 2; i <= n; i++) {
        const next = prev + curr;
        prev = curr;
        curr = next;
    }
    return curr;
};
