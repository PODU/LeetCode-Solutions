/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @param {number} d
 * @return {number}
 */
var findTheDistanceValue = function(arr1, arr2, d) {
    arr2.sort((a, b) => a - b);

    let count = 0;
    for (const v of arr1) {
        let lo = 0, hi = arr2.length;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (arr2[mid] < v - d) lo = mid + 1; else hi = mid;
        }
        if (lo === arr2.length || arr2[lo] > v + d) count++;
    }
    return count;
};
