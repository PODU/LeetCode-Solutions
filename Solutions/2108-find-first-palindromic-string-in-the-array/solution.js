/**
 * @param {string[]} words
 * @return {string}
 */
var firstPalindrome = function(words) {
    const isPal = (s) => {
        let l = 0, r = s.length - 1;
        while (l < r) { if (s[l] !== s[r]) return false; l++; r--; }
        return true;
    };
    for (const w of words) if (isPal(w)) return w;
    return '';
};
