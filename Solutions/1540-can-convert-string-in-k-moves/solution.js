/**
 * @param {string} s
 * @param {string} t
 * @param {number} k
 * @return {boolean}
 */
// each required shift d (1..25) must use distinct move numbers
var canConvertString = function(s, t, k) {
    if (s.length !== t.length) return false;
    const cnt = new Int32Array(26);
    for (let i = 0; i < s.length; i++) {
        const d = (t.charCodeAt(i) - s.charCodeAt(i) + 26) % 26;
        if (d === 0) continue;
        if (d + 26 * cnt[d] > k) return false;
        cnt[d]++;
    }
    return true;
};
