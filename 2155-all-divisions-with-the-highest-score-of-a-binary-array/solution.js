/**
 * @param {number[]} nums
 * @return {number[]}
 */
// the score at split i is (zeros left of i) + (ones from i onward). Sweep i
var maxScoreIndices = function(nums) {
    const n = nums.length;
    let totalOnes = 0;
    for (const x of nums) totalOnes += x;
    let leftZeros = 0, leftOnes = 0, best = -1;
    const res = [];
    for (let i = 0; i <= n; i++) {
        const score = leftZeros + (totalOnes - leftOnes);
        if (score > best) { best = score; res.length = 0; res.push(i); }
        else if (score === best) res.push(i);
        if (i < n) { if (nums[i] === 0) leftZeros++; else leftOnes++; }
    }
    return res;
};
