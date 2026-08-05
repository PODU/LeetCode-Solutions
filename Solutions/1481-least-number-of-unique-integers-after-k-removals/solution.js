/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
var findLeastNumOfUniqueInts = function(arr, k) {
    const freq = new Map();
    for (const x of arr) freq.set(x, (freq.get(x) || 0) + 1);
    const counts = [...freq.values()].sort((a, b) => a - b);
    let unique = counts.length;
    for (const c of counts) {
        if (k >= c) {
            k -= c;
            unique--;
        } else break;
    }
    return unique;
};
