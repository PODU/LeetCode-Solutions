/**
 * @param {string} s
 * @param {number[]} spaces
 * @return {string}
 */
var addSpaces = function(s, spaces) {
    const res = [];
    let si = 0;
    for (let i = 0; i < s.length; i++) {
        if (si < spaces.length && spaces[si] === i) { res.push(' '); si++; }
        res.push(s[i]);
    }
    return res.join('');
};
