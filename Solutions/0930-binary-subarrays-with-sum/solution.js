/**
 * @param {number[]} nums
 * @param {number} goal
 * @return {number}
 */
// prefix-sum counting. Running sum s; subarrays ending here with sum
var numSubarraysWithSum = function(nums, goal) {
    const prefixCount = new Uint32Array(nums.length + 1);
    prefixCount[0] = 1;
    let sum = 0;
    let total = 0;
    for (const v of nums) {
        sum += v;
        if (sum - goal >= 0) total += prefixCount[sum - goal];
        prefixCount[sum]++;
    }
    return total;
};
