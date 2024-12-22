/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countGood = function(nums, k) {
    const freq = new Map();
    let pairs = 0, left = 0, ans = 0;
    for (let right = 0; right < nums.length; right++) {
        const x = nums[right];
        const f = freq.get(x) || 0;
        pairs += f;
        freq.set(x, f + 1);
        while (pairs >= k) {
            const y = nums[left];
            const fy = freq.get(y) - 1;
            freq.set(y, fy);
            pairs -= fy;
            left++;
        }
        ans += left;
    }
    return ans;
};
