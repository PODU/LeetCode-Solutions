/**
 * @param {string} s
 * @param {string} target
 * @return {boolean}
 */
// the operation (s[i], s[j]) -> (s[i] OR s[j], s[i] XOR s[j]) can never turn an all-zero
var makeStringsEqual = function(s, target) {
    return s.includes('1') === target.includes('1');
};
