/**
 * @param {number[]} nums
 * @return {number}
 */
var squareFreeSubsets = function(nums) {
    const MOD = 1000000007n;
    const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];
    // precompute mask for each value 1..30 (-1 if not square-free)
    const maskOf = new Array(31).fill(0);
    for (let v = 1; v <= 30; v++) {
        let x = v, mask = 0, ok = true;
        for (let b = 0; b < primes.length; b++) {
            const p = primes[b];
            if (x % p === 0) {
                x /= p;
                if (x % p === 0) { ok = false; break; } // square factor
                mask |= 1 << b;
            }
        }
        maskOf[v] = ok ? mask : -1;
    }

    const count = new Array(31).fill(0);
    for (const v of nums) count[v]++;

    const FULL = 1 << primes.length;
    const dp = new Array(FULL).fill(0n);
    dp[0] = 1n;
    for (let v = 2; v <= 30; v++) {
        if (count[v] === 0 || maskOf[v] <= 0) continue; // skip absent, non-square-free, and value 1
        const m = maskOf[v];
        const f = BigInt(count[v]);
        const snap = dp.slice();
        for (let s = 0; s < FULL; s++) {
            if (snap[s] !== 0n && (s & m) === 0) {
                dp[s | m] = (dp[s | m] + snap[s] * f) % MOD;
            }
        }
    }
    let subsetsNon1 = 0n;
    for (const v of dp) subsetsNon1 = (subsetsNon1 + v) % MOD;

    // multiply by 2^(count of 1s), then remove the empty subset
    let pow1 = 1n;
    for (let i = 0; i < count[1]; i++) pow1 = (pow1 * 2n) % MOD;
    let ans = (subsetsNon1 * pow1 - 1n) % MOD;
    ans = ((ans % MOD) + MOD) % MOD;
    return Number(ans);
};
