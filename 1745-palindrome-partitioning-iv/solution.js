/**
 * @param {string} s
 * @return {boolean}
 */
// precompute pal[i][j] = whether s[i..j] is a palindrome via the
var checkPartitioning = function(s) {
    const n = s.length;
    const pal = Array.from({ length: n }, () => new Uint8Array(n));
    for (let i = n - 1; i >= 0; i--) {
        pal[i][i] = 1;
        for (let j = i + 1; j < n; j++) {
            if (s[i] === s[j]) pal[i][j] = (j === i + 1) ? 1 : pal[i + 1][j - 1];
        }
    }
    for (let i = 1; i <= n - 2; i++) {
        if (!pal[0][i - 1]) continue;
        for (let j = i + 1; j <= n - 1; j++) {
            if (pal[i][j - 1] && pal[j][n - 1]) return true;
        }
    }
    return false;
};
