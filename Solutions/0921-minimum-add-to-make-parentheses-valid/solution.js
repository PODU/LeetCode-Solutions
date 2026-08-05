/**
 * @param {string} s
 * @return {number}
 */
// counter for unmatched opens; a ')' with no open increments the
var minAddToMakeValid = function(s) {
    let open = 0;
    let insertions = 0;
    for (const ch of s) {
        if (ch === '(') {
            open++;
        } else if (open > 0) {
            open--;
        } else {
            insertions++;
        }
    }
    return insertions + open;
};
