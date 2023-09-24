/**
 * @param {string} s
 * @return {string}
 */
var longestPrefix = function(s) {
    const n = s.length;
    const fail = new Int32Array(n);
    for (let i = 1; i < n; i++) {
        let k = fail[i - 1];
        while (k > 0 && s[i] !== s[k]) k = fail[k - 1];
        if (s[i] === s[k]) k++;
        fail[i] = k;
    }
    return s.slice(0, fail[n - 1]);
};
