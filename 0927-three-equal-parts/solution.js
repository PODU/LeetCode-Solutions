/**
 * @param {number[]} arr
 * @return {number[]}
 */
// the three parts must contain the same number of ones (total % 3
var threeEqualParts = function(arr) {
    const n = arr.length;
    let ones = 0;
    for (const b of arr) ones += b;
    if (ones === 0) return [0, n - 1]; // all zeros: any split works
    if (ones % 3 !== 0) return [-1, -1];

    const per = ones / 3;
    // indices of the first one of each third
    let first = -1, second = -1, third = -1;
    let seen = 0;
    for (let i = 0; i < n; i++) {
        if (arr[i] === 1) {
            seen++;
            if (seen === 1) first = i;
            if (seen === per + 1) second = i;
            if (seen === 2 * per + 1) third = i;
        }
    }

    // compare the three blocks position by position for the length of the
    // final block (third..n-1)
    const len = n - third;
    if (first + len > second || second + len > third) return [-1, -1];
    for (let k = 0; k < len; k++) {
        if (arr[first + k] !== arr[third + k] || arr[second + k] !== arr[third + k]) {
            return [-1, -1];
        }
    }
    return [first + len - 1, second + len];
};
