/**
 * @param {number[]} nums
 * @return {number}
 */
var reversePairs = function(nums) {
    const buf = new Array(nums.length);

    const sortCount = function(lo, hi) {
        if (hi - lo <= 1) return 0;
        const mid = (lo + hi) >> 1;
        let count = sortCount(lo, mid) + sortCount(mid, hi);

        let j = mid;
        for (let i = lo; i < mid; i++) {
            while (j < hi && nums[i] > 2 * nums[j]) j++;
            count += j - mid;
        }

        // merge the two sorted halves into buf, then copy back
        let a = lo, b = mid, k = lo;
        while (a < mid && b < hi) {
            buf[k++] = nums[a] <= nums[b] ? nums[a++] : nums[b++];
        }
        while (a < mid) buf[k++] = nums[a++];
        while (b < hi) buf[k++] = nums[b++];
        for (let t = lo; t < hi; t++) nums[t] = buf[t];

        return count;
    };

    return sortCount(0, nums.length);
};
