/**
 * @param {string} s
 * @param {string[]} words
 * @return {boolean}
 */
// walk an index into s, consuming words in order. Each word must match s
var isPrefixString = function(s, words) {
    let i = 0;
    for (const w of words) {
        if (!s.startsWith(w, i)) return false;
        i += w.length;
        if (i === s.length) return true;
    }
    return i === s.length;
};
