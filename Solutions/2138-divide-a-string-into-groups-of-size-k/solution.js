/**
 * @param {string} s
 * @param {number} k
 * @param {character} fill
 * @return {string[]}
 */
var divideString = function(s, k, fill) {
    const res = [];
    for (let i = 0; i < s.length; i += k) {
        let g = s.slice(i, i + k);
        while (g.length < k) g += fill;
        res.push(g);
    }
    return res;
};
