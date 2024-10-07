/**
 * @param {string} s
 * @return {character}
 */
// scan left to right tracking which letters have been seen; the first letter whose
var repeatedCharacter = function(s) {
    const seen = new Set();
    for (const ch of s) {
        if (seen.has(ch)) return ch;
        seen.add(ch);
    }
    return '';
};
