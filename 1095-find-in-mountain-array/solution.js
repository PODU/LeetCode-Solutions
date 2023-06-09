/**
 * @param {number} target
 * @param {MountainArray} mountainArr
 * @return {number}
 */
var findInMountainArray = function(target, mountainArr) {
    const n = mountainArr.length();

    let lo = 0, hi = n - 1;
    while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (mountainArr.get(mid) < mountainArr.get(mid + 1)) lo = mid + 1;
        else hi = mid;
    }
    const peak = lo;

    const search = (lo2, hi2, ascending) => {
        while (lo2 <= hi2) {
            const mid = (lo2 + hi2) >> 1;
            const v = mountainArr.get(mid);
            if (v === target) return mid;
            if (ascending ? v < target : v > target) lo2 = mid + 1;
            else hi2 = mid - 1;
        }
        return -1;
    };

    const left = search(0, peak, true);
    if (left !== -1) return left;
    return search(peak + 1, n - 1, false);
};
