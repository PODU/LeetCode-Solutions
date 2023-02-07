/**
 * @param {string} s
 * @return {number[][]}
 */
// scan runs of equal characters; for each run of length >= 3 record [start, end]
var largeGroupPositions = function(s) {
    const result = [];
    const n = s.length;
    let start = 0;
    for (let i = 1; i <= n; i++) {
        if (i === n || s[i] !== s[start]) {
            if (i - start >= 3) {
                result.push([start, i - 1]);
            }
            start = i;
        }
    }
    return result;
};
