/**
 * @param {string} s
 * @return {number[]}
 */
// greedy two pointers. On 'I' emit the smallest unused value, on 'D'
var diStringMatch = function(s) {
    let lo = 0;
    let hi = s.length;
    const out = new Array(s.length + 1);
    for (let i = 0; i < s.length; i++) {
        out[i] = s[i] === 'I' ? lo++ : hi--;
    }
    out[s.length] = lo; // lo === hi here
    return out;
};
