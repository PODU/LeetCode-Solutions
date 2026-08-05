/**
 * @param {string} s
 * @return {number}
 */
var longestAwesome = function(s) {
    const first = new Int32Array(1024).fill(-2);
    first[0] = -1;
    let mask = 0, ans = 1;
    for (let i = 0; i < s.length; i++) {
        mask ^= 1 << (s.charCodeAt(i) - 48);
        if (first[mask] !== -2) ans = Math.max(ans, i - first[mask]);
        else first[mask] = i;
        for (let b = 0; b < 10; b++) {
            const m2 = mask ^ (1 << b);
            if (first[m2] !== -2) ans = Math.max(ans, i - first[m2]);
        }
    }
    return ans;
};
