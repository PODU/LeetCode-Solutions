/**
 * @param {string} s
 * @return {number}
 */
var countAsterisks = function(s) {
    let inside = false, cnt = 0;
    for (const ch of s) {
        if (ch === '|') inside = !inside;
        else if (ch === '*' && !inside) cnt++;
    }
    return cnt;
};
