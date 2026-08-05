/**
 * @param {string} s
 * @return {number}
 */
var secondHighest = function(s) {
    let first = -1, second = -1;
    for (const ch of s) {
        const d = ch.charCodeAt(0) - 48;
        if (d < 0 || d > 9) continue;
        if (d > first) { second = first; first = d; }
        else if (d < first && d > second) second = d;
    }
    return second;
};
