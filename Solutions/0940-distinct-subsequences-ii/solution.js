/**
 * @param {string} s
 * @return {number}
 */
var distinctSubseqII = function(s) {
    const MOD = 1000000007;
    const last = new Array(26).fill(-1); // total before previous occurrence
    let total = 1; // empty subsequence

    for (let i = 0; i < s.length; i++) {
        const c = s.charCodeAt(i) - 97;
        const prev = total;
        total = total * 2 % MOD;
        if (last[c] !== -1) {
            total = (total - last[c] + MOD) % MOD;
        }
        last[c] = prev;
    }
    return (total - 1 + MOD) % MOD; // drop the empty subsequence
};
