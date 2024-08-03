/**
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
// for each letter, the two strings must end with equal counts. Since
var minSteps = function(s, t) {
    const c = new Array(26).fill(0);
    for (const ch of s) c[ch.charCodeAt(0) - 97]++;
    for (const ch of t) c[ch.charCodeAt(0) - 97]--;
    let ans = 0;
    for (const v of c) ans += Math.abs(v);
    return ans;
};
