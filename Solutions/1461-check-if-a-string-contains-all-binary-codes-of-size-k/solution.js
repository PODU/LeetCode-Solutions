/**
 * @param {string} s
 * @param {number} k
 * @return {boolean}
 */
var hasAllCodes = function(s, k) {
    const need = 1 << k;
    if (s.length < need + k - 1) return false;
    const seen = new Uint8Array(need);
    let found = 0, cur = 0;
    const mask = need - 1;
    for (let i = 0; i < s.length; i++) {
        cur = ((cur << 1) | (s.charCodeAt(i) - 48)) & mask;
        if (i >= k - 1 && !seen[cur]) {
            seen[cur] = 1;
            if (++found === need) return true;
        }
    }
    return false;
};
