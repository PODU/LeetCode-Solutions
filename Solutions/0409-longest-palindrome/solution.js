/**
 * @param {string} s
 * @return {number}
 */
// count occurrences of each character. Each character contributes
var longestPalindrome = function(s) {
    const counts = new Map();
    for (const ch of s) {
        counts.set(ch, (counts.get(ch) || 0) + 1);
    }

    let length = 0;
    let hasOdd = false;
    for (const count of counts.values()) {
        length += Math.floor(count / 2) * 2;
        if (count % 2 === 1) hasOdd = true;
    }

    return hasOdd ? length + 1 : length;
};
