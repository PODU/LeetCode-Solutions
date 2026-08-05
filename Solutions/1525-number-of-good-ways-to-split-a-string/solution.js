/**
 * @param {string} s
 * @return {number}
 */
var numSplits = function(s) {
    const n = s.length;
    const suffix = new Int32Array(n);
    const seen = new Int32Array(26);
    let distinct = 0;
    for (let i = n - 1; i >= 0; i--) {
        const c = s.charCodeAt(i) - 97;
        if (seen[c]++ === 0) distinct++;
        suffix[i] = distinct;
    }
    seen.fill(0);
    distinct = 0;
    let ans = 0;
    for (let i = 0; i < n - 1; i++) {
        const c = s.charCodeAt(i) - 97;
        if (seen[c]++ === 0) distinct++;
        if (distinct === suffix[i + 1]) ans++;
    }
    return ans;
};
