/**
 * @param {number[]} locations
 * @param {number} start
 * @param {number} finish
 * @param {number} fuel
 * @return {number}
 */
var countRoutes = function(locations, start, finish, fuel) {
    const MOD = 1000000007;
    const n = locations.length;
    const memo = Array.from({ length: n }, () => new Int32Array(fuel + 1).fill(-1));
    const dp = (city, f) => {
        if (memo[city][f] !== -1) return memo[city][f];
        let count = city === finish ? 1 : 0;
        for (let next = 0; next < n; next++) {
            if (next === city) continue;
            const cost = Math.abs(locations[city] - locations[next]);
            if (cost <= f) count = (count + dp(next, f - cost)) % MOD;
        }
        memo[city][f] = count;
        return count;
    };
    return dp(start, fuel);
};
