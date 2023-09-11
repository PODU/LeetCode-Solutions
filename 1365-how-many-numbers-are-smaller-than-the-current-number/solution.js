/**
 * @param {number[]} nums
 * @return {number[]}
 */
// counting sort over 0..100; prefix counts give the answer per
var smallerNumbersThanCurrent = function(nums) {
    const counts = new Array(102).fill(0);
    for (const v of nums) counts[v + 1]++;
    for (let i = 1; i < counts.length; i++) counts[i] += counts[i - 1];
    return nums.map(v => counts[v]);
};
