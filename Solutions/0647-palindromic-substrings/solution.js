/**
 * @param {string} s
 * @return {number}
 */
var countSubstrings = function(s) {
    const n = s.length;
    let count = 0;

    const expand = (left, right) => {
        while (left >= 0 && right < n && s[left] === s[right]) {
            count++;
            left--;
            right++;
        }
    };

    for (let center = 0; center < n; center++) {
        expand(center, center); // odd-length palindromes
        expand(center, center + 1); // even-length palindromes
    }

    return count;
};
