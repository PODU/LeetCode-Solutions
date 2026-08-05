/**
 * @param {string} s
 * @return {number}
 */
// greedily extend the current substring until a character repeats; then start a new
var partitionString = function(s) {
    const seen = new Set();
    let count = 1;
    for (const ch of s) {
        if (seen.has(ch)) { count++; seen.clear(); }
        seen.add(ch);
    }
    return count;
};
