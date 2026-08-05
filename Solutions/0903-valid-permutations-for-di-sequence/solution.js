/**
 * @param {string} s
 * @return {number}
 */
var numPermsDISequence = function(s) {
    const MOD = 1000000007;
    const n = s.length;
    let dp = [1]; // one element, rank 0

    for (let i = 0; i < n; i++) {
        const ndp = new Array(i + 2).fill(0);
        if (s[i] === 'I') {
            let run = 0;
            for (let j = 0; j <= i + 1; j++) {
                ndp[j] = run;
                if (j <= i) run = (run + dp[j]) % MOD;
            }
        } else {
            let run = 0;
            for (let j = i + 1; j >= 0; j--) {
                if (j <= i) run = (run + dp[j]) % MOD; // include dp[j]: sum over k >= j
                ndp[j] = run;
            }
        }
        dp = ndp;
    }

    let total = 0;
    for (const v of dp) total = (total + v) % MOD;
    return total;
};
