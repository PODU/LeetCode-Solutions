/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
// compute the decoded length while scanning forward (may exceed
var decodeAtIndex = function(s, k) {
    let len = 0;
    let i = 0;
    // grow length until it covers k
    while (len < k) {
        const ch = s[i];
        if (ch >= '1' && ch <= '9') {
            len *= Number(ch);
        } else {
            len++;
        }
        i++;
    }

    for (i--; ; i--) {
        const ch = s[i];
        if (ch >= '1' && ch <= '9') {
            len /= Number(ch);
            k %= len;
        } else {
            if (k === len || k === 0) return ch;
            len--;
        }
    }
};
