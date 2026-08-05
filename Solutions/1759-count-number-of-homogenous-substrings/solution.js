/**
 * @param {string} s
 * @return {number}
 */
var countHomogenous = function(s) {
    const MOD = 1000000007;
    let total = 0, run = 0;
    let prev = '';
    for (const ch of s) {
        run = (ch === prev) ? run + 1 : 1;
        total = (total + run) % MOD; // each extension adds `run` new substrings ending here
        prev = ch;
    }
    return total;
};
