/**
 * @param {number[]} arr
 * @return {number}
 */
// kadane with two states: keep = best subarray ending here with no
var maximumSum = function(arr) {
    let keep = arr[0];
    let del = -Infinity;
    let best = arr[0];

    for (let i = 1; i < arr.length; i++) {
        del = Math.max(keep, del + arr[i]);
        keep = Math.max(keep + arr[i], arr[i]);
        best = Math.max(best, keep, del);
    }
    return best;
};
