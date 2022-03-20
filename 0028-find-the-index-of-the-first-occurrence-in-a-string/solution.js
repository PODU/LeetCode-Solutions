/**
 * @param {string} haystack
 * @param {string} needle
 * @return {number}
 */
var strStr = function(haystack, needle) {
    const m = needle.length;
    if (m === 0) return 0;
    const n = haystack.length;
    if (m > n) return -1;

    // build LPS (longest proper prefix which is also suffix) table
    const lps = new Array(m).fill(0);
    for (let i = 1, len = 0; i < m; ) {
        if (needle[i] === needle[len]) {
            lps[i++] = ++len;
        } else if (len > 0) {
            len = lps[len - 1];
        } else {
            lps[i++] = 0;
        }
    }

    // scan haystack, advancing through needle via the LPS table
    for (let i = 0, j = 0; i < n; ) {
        if (haystack[i] === needle[j]) {
            i++;
            j++;
            if (j === m) return i - m;
        } else if (j > 0) {
            j = lps[j - 1];
        } else {
            i++;
        }
    }
    return -1;
};
