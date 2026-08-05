/**
 * @param {string} s
 * @return {number}
 */
var numSub = function(s) {
    const MOD = 1000000007;
    let ans = 0, run = 0;
    for (let i = 0; i < s.length; i++) {
        if (s[i] === '1') {
            run++;
            ans = (ans + run) % MOD;
        } else {
            run = 0;
        }
    }
    return ans;
};
