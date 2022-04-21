/**
 * @param {string} s
 * @return {number}
 */
var numDecodings = function(s) {
    if (s.length === 0 || s[0] === '0') return 0;

    let prev2 = 1; // dp[i-2]
    let prev1 = 1; // dp[i-1]

    for (let i = 1; i < s.length; i++) {
        let cur = 0;
        if (s[i] !== '0') {
            cur += prev1;
        }
        const twoDigit = (s.charCodeAt(i - 1) - 48) * 10 + (s.charCodeAt(i) - 48);
        if (twoDigit >= 10 && twoDigit <= 26) {
            cur += prev2;
        }
        if (cur === 0) return 0; // dead end (e.g. an isolated/invalid '0')
        prev2 = prev1;
        prev1 = cur;
    }

    return prev1;
};
