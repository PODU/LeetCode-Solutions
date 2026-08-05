/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var getLucky = function(s, k) {
    let str = '';
    for (let i = 0; i < s.length; i++) str += (s.charCodeAt(i) - 96);
    for (let t = 0; t < k; t++) {
        let sum = 0;
        for (let i = 0; i < str.length; i++) sum += str.charCodeAt(i) - 48;
        str = String(sum);
    }
    return Number(str);
};
