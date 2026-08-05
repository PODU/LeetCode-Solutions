/**
 * @param {string} s
 * @return {number}
 */
var findTheLongestBalancedSubstring = function(s) {
    let best = 0, zeros = 0, ones = 0;
    for (let i = 0; i < s.length; i++) {
        if (s[i] === '0') {
            if (i > 0 && s[i - 1] === '1') { zeros = 0; ones = 0; } // new block after a one
            zeros++;
        } else {
            ones++;
            best = Math.max(best, 2 * Math.min(zeros, ones));
        }
    }
    return best;
};
