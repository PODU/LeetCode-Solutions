/**
 * @param {string} s
 * @param {number} minJump
 * @param {number} maxJump
 * @return {boolean}
 */
var canReach = function(s, minJump, maxJump) {
    const n = s.length;
    const dp = new Uint8Array(n);
    const pref = new Int32Array(n + 1); // pref[i+1] = number of reachable indices in [0, i]
    dp[0] = 1;
    pref[1] = 1;
    for (let i = 1; i < n; i++) {
        if (s[i] === '0' && i >= minJump) {
            const lo = i - maxJump < 0 ? 0 : i - maxJump;
            const hi = i - minJump; // >= 0 since i >= minJump
            if (pref[hi + 1] - pref[lo] > 0) dp[i] = 1;
        }
        pref[i + 1] = pref[i] + dp[i];
    }
    return dp[n - 1] === 1;
};
