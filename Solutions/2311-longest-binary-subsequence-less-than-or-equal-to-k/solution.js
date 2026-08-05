/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
// build the kept subsequence from the right, tracking its current length `len`
var longestSubsequence = function(s, k) {
    let len = 0, val = 0;
    for (let i = s.length - 1; i >= 0; i--) {
        if (s[i] === '0') {
            len++;
        } else if (len < 31 && val + (1 << len) <= k) {
            val += (1 << len);
            len++;
        }
    }
    return len;
};
