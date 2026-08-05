/**
 * @param {string} s
 * @return {number}
 */
// the score of s_i (the length-i suffix of s) is the longest common prefix
var sumScores = function(s) {
    const n = s.length;
    const z = new Array(n).fill(0);
    z[0] = n;
    let l = 0, r = 0;
    for (let i = 1; i < n; i++) {
        if (i < r) z[i] = Math.min(r - i, z[i - l]);
        while (i + z[i] < n && s[z[i]] === s[i + z[i]]) z[i]++;
        if (i + z[i] > r) { l = i; r = i + z[i]; }
    }
    let sum = 0;
    for (const v of z) sum += v;
    return sum;
};
