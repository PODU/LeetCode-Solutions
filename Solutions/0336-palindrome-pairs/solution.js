/**
 * @param {string[]} words
 * @return {number[][]}
 */
var palindromePairs = function(words) {
    const index = new Map();
    for (let i = 0; i < words.length; i++) {
        index.set(words[i], i);
    }

    const isPalindrome = (s, lo, hi) => {
        while (lo < hi) {
            if (s[lo] !== s[hi]) return false;
            lo++;
            hi--;
        }
        return true;
    };

    const reverse = (s) => s.split('').reverse().join('');

    const result = [];
    for (let i = 0; i < words.length; i++) {
        const word = words[i];
        const len = word.length;
        for (let j = 0; j <= len; j++) {
            // if prefix is a palindrome, reverse(suffix) + word is a palindrome
            if (isPalindrome(word, 0, j - 1)) {
                const rev = reverse(word.slice(j));
                if (index.has(rev) && index.get(rev) !== i) {
                    result.push([index.get(rev), i]);
                }
            }
            // skip j === len to avoid duplicating the full-word case above
            if (j !== len && isPalindrome(word, j, len - 1)) {
                const rev = reverse(word.slice(0, j));
                if (index.has(rev) && index.get(rev) !== i) {
                    result.push([i, index.get(rev)]);
                }
            }
        }
    }
    return result;
};
