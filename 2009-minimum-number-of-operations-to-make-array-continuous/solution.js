/**
 * @param {number[]} nums
 * @return {number}
 */
// the final array is a run of n consecutive distinct integers, so it is
var minOperations = function(nums) {
    const n = nums.length;
    const uniq = [...new Set(nums)].sort((a, b) => a - b);
    let ans = n, j = 0;
    for (let i = 0; i < uniq.length; i++) {
        while (j < uniq.length && uniq[j] <= uniq[i] + n - 1) j++;
        const keep = j - i;
        if (n - keep < ans) ans = n - keep;
    }
    return ans;
};
