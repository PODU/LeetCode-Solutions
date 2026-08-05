/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var minSwap = function(nums1, nums2) {
    const n = nums1.length;
    let keep = 0; // no swap at index 0
    let swap = 1; // swap at index 0

    for (let i = 1; i < n; i++) {
        let nextKeep = Infinity;
        let nextSwap = Infinity;

        const natural = nums1[i] > nums1[i - 1] && nums2[i] > nums2[i - 1];
        const crossed = nums1[i] > nums2[i - 1] && nums2[i] > nums1[i - 1];

        if (natural) {
            // keep i and keep i-1; swap i and swap i-1
            nextKeep = Math.min(nextKeep, keep);
            nextSwap = Math.min(nextSwap, swap + 1);
        }
        if (crossed) {
            nextKeep = Math.min(nextKeep, swap);
            nextSwap = Math.min(nextSwap, keep + 1);
        }

        keep = nextKeep;
        swap = nextSwap;
    }

    return Math.min(keep, swap);
};
