/**
 * @param {number[]} nums
 * @return {number}
 */
// values are 1..30. A good subset's product is square-free, so any value
var numberOfGoodSubsets = function(nums) {
    const MOD = 1000000007;
    const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];
    const cnt = new Array(31).fill(0);
    for (const x of nums) cnt[x]++;

    const masks = new Array(31).fill(-1);
    for (let v = 2; v <= 30; v++) {
        let x = v, mask = 0, ok = true;
        for (let pi = 0; pi < primes.length; pi++) {
            const p = primes[pi];
            if (x % p === 0) {
                x /= p;
                if (x % p === 0) { ok = false; break; } // squared prime -> not square-free
                mask |= (1 << pi);
            }
        }
        if (ok) masks[v] = mask;
    }

    const FULL = 1 << primes.length;
    const dp = new Array(FULL).fill(0);
    dp[0] = 1;
    for (let v = 2; v <= 30; v++) {
        const mv = masks[v];
        if (mv < 0 || cnt[v] === 0) continue;
        const c = cnt[v];
        for (let mask = FULL - 1; mask >= 0; mask--) {
            if ((mask & mv) !== mv) continue;
            const prev = mask ^ mv;
            if (dp[prev]) dp[mask] = (dp[mask] + dp[prev] * c) % MOD;
        }
    }

    let total = 0;
    for (let mask = 1; mask < FULL; mask++) total = (total + dp[mask]) % MOD;
    let pow = 1;
    for (let i = 0; i < cnt[1]; i++) pow = (pow * 2) % MOD;
    // total and pow are each < MOD ~ 1e9, so their product can reach ~1e18 and
    // exceed 2^53; use BigInt for the final modular multiply to stay exact
    return Number((BigInt(total) * BigInt(pow)) % BigInt(MOD));
};
