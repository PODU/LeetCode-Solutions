/**
 * @param {string} s
 * @param {character} letter
 * @return {number}
 */
var percentageLetter = function(s, letter) {
    let cnt = 0;
    for (const ch of s) if (ch === letter) cnt++;
    return Math.floor(cnt * 100 / s.length);
};
