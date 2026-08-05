/**
 * @param {number[][]} nums
 * @return {number[]}
 */
var findDiagonalOrder = function(nums) {
    const buckets = [];
    for (let r = 0; r < nums.length; r++) {
        for (let c = 0; c < nums[r].length; c++) {
            const d = r + c;
            if (!buckets[d]) buckets[d] = [];
            buckets[d].push(nums[r][c]);
        }
    }

    const out = [];
    for (const bucket of buckets) {
        if (!bucket) continue;
        for (let i = bucket.length - 1; i >= 0; i--) {
            out.push(bucket[i]);
        }
    }
    return out;
};
