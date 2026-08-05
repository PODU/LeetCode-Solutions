/**
 * @param {string} s
 * @return {number}
 */
var minimumDeletions = function(s) {
    let res = 0, bCount = 0;
    for (let i = 0; i < s.length; i++) {
        if (s[i] === 'b') bCount++;
        else res = Math.min(res + 1, bCount);
    }
    return res;
};
