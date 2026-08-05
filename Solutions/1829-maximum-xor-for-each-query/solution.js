/**
 * @param {number[]} nums
 * @param {number} maximumBit
 * @return {number[]}
 */
var getMaximumXor = function(nums, maximumBit) {
    const mask = (1 << maximumBit) - 1;
    let total = 0;
    for (const x of nums) total ^= x;
    const n = nums.length;
    const answer = new Array(n);
    for (let i = 0; i < n; i++) {
        answer[i] = total ^ mask;
        total ^= nums[n - 1 - i]; // drop the current last element
    }
    return answer;
};
