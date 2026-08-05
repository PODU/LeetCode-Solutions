/**
 * @param {number[][]} hats
 * @return {number}
 */
var numberWays = function(hats) {
    const MOD = 1000000007;
    const n = hats.length;
    const full = 1 << n;

    const fans = Array.from({ length: 41 }, () => []);
    hats.forEach((list, person) => {
        for (const h of list) fans[h].push(person);
    });

    let dp = new Array(full).fill(0);
    dp[0] = 1;

    for (let h = 1; h <= 40; h++) {
        const next = dp.slice(); // hat h unused
        for (let mask = 0; mask < full; mask++) {
            if (dp[mask] === 0) continue;
            for (const person of fans[h]) {
                if (mask & (1 << person)) continue;
                const nm = mask | (1 << person);
                next[nm] = (next[nm] + dp[mask]) % MOD;
            }
        }
        dp = next;
    }
    return dp[full - 1];
};
