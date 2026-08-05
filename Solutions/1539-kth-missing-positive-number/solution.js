/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
// arr[i] - (i+1) missing numbers precede index i; binary search
var findKthPositive = function(arr, k) {
    let lo = 0, hi = arr.length;
    while (lo < hi) {
        const mid = (lo + hi) >>> 1;
        if (arr[mid] - mid - 1 >= k) hi = mid; else lo = mid + 1;
    }
    return k + lo;
};
