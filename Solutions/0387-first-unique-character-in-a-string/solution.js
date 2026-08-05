/**
 * @param {string} s
 * @return {number}
 */
var firstUniqChar = function(s) {
    const counts = new Array(26).fill(0);
    const base = 97; // 'a'
    for (let i = 0; i < s.length; i++) {
        counts[s.charCodeAt(i) - base]++;
    }
    for (let i = 0; i < s.length; i++) {
        if (counts[s.charCodeAt(i) - base] === 1) return i;
    }
    return -1;
};
