/**
 * @param {string} s
 * @return {number}
 */
// the optimal plan removes a prefix from the left, a suffix from the right,
var minimumTime = function(s) {
    const n = s.length;
    const right = new Array(n + 1).fill(0);
    for (let i = n - 1; i >= 0; i--) right[i] = Math.min(right[i + 1] + (s[i] === '1' ? 2 : 0), n - i);
    let ans = right[0], left = 0;
    for (let i = 0; i < n; i++) {
        left = Math.min(left + (s[i] === '1' ? 2 : 0), i + 1);
        ans = Math.min(ans, left + right[i + 1]);
    }
    return ans;
};
