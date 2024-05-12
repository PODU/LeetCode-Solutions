/**
 * @param {string} word
 * @return {number}
 */
// the pointer starts at 'a'. For each character, moving from the current
var minTimeToType = function(word) {
    let total = 0, prev = 0;
    for (let i = 0; i < word.length; i++) {
        const cur = word.charCodeAt(i) - 97;
        const d = Math.abs(cur - prev);
        total += Math.min(d, 26 - d) + 1;
        prev = cur;
    }
    return total;
};
