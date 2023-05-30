/**
 * @param {number[]} arr
 * @return {number[]}
 */
// find the rightmost index i with arr[i] > arr[i + 1] (else already
var prevPermOpt1 = function(arr) {
    const n = arr.length;
    let i = n - 2;
    while (i >= 0 && arr[i] <= arr[i + 1]) i--;
    if (i < 0) return arr;

    let j = -1;
    for (let k = i + 1; k < n; k++) {
        if (arr[k] < arr[i] && (j === -1 || arr[k] > arr[j])) {
            j = k; // strictly greater keeps the leftmost duplicate
        }
    }
    [arr[i], arr[j]] = [arr[j], arr[i]];
    return arr;
};
