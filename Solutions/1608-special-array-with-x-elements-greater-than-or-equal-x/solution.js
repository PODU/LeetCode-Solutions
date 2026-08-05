/**
 * @param {number[]} nums
 * @return {number}
 */
var specialArray = function(nums) {
    const a = [...nums].sort((x, y) => x - y);
    const n = a.length;
    for (let x = 0; x <= n; x++) {
        let lo = 0, hi = n;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (a[mid] >= x) hi = mid; else lo = mid + 1;
        }
        if (n - lo === x) return x;
    }
    return -1;
};
