/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number[]}
 */
// sort ascending; two pointers from both ends pick the stronger end
var getStrongest = function(arr, k) {
    const a = [...arr].sort((x, y) => x - y);
    const m = a[(a.length - 1) >> 1];
    const res = new Array(k);
    let lo = 0, hi = a.length - 1;
    for (let i = 0; i < k; i++) {
        res[i] = a[hi] - m >= m - a[lo] ? a[hi--] : a[lo++];
    }
    return res;
};
