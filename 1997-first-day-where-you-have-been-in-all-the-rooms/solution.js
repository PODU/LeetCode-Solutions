/**
 * @param {number[]} nextVisit
 * @return {number}
 */
var firstDayBeenInAllRooms = function(nextVisit) {
    const MOD = 1000000007;
    const n = nextVisit.length;
    const f = new Array(n).fill(0);
    for (let i = 0; i + 1 < n; i++) {
        f[i + 1] = ((2 * f[i] - f[nextVisit[i]] + 2) % MOD + MOD) % MOD;
    }
    return f[n - 1];
};
