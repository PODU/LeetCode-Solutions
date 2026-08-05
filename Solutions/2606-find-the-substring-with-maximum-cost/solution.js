/**
 * @param {string} s
 * @param {string} chars
 * @param {number[]} vals
 * @return {number}
 */
var maximumCostSubstring = function(s, chars, vals) {
    const value = new Array(26);
    for (let i = 0; i < 26; i++) value[i] = i + 1;
    for (let i = 0; i < chars.length; i++) value[chars.charCodeAt(i) - 97] = vals[i];

    let best = 0, cur = 0;
    for (let i = 0; i < s.length; i++) {
        cur += value[s.charCodeAt(i) - 97];
        if (cur < 0) cur = 0;
        if (cur > best) best = cur;
    }
    return best;
};
