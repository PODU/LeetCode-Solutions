/**
 * @param {string} s1
 * @param {string} s2
 * @return {number}
 */
// dp[i][j] = min ASCII delete sum to make s1[0..i) and s2[0..j) equal
var minimumDeleteSum = function(s1, s2) {
    var m = s1.length, n = s2.length;
    var prev = new Array(n + 1);
    prev[0] = 0;
    for (var j = 1; j <= n; j++) {
        prev[j] = prev[j - 1] + s2.charCodeAt(j - 1);
    }

    for (var i = 1; i <= m; i++) {
        var curr = new Array(n + 1);
        curr[0] = prev[0] + s1.charCodeAt(i - 1);
        for (var k = 1; k <= n; k++) {
            if (s1.charCodeAt(i - 1) === s2.charCodeAt(k - 1)) {
                curr[k] = prev[k - 1];
            } else {
                curr[k] = Math.min(
                    prev[k] + s1.charCodeAt(i - 1),
                    curr[k - 1] + s2.charCodeAt(k - 1)
                );
            }
        }
        prev = curr;
    }

    return prev[n];
};
