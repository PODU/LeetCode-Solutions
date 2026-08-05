/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSubarray = function(nums) {
    let l = 0, zeros = 0, ans = 0;
    for (let r = 0; r < nums.length; r++) {
        if (nums[r] === 0) zeros++;
        while (zeros > 1) {
            if (nums[l++] === 0) zeros--;
        }
        ans = Math.max(ans, r - l); // window size minus 1 (deleted element)
    }
    return ans;
};
