/**
 * @param {number[]} nums
 * @return {number[]}
 */
// there are equal numbers of positives and negatives. Collect each,
var rearrangeArray = function(nums) {
    const pos = [], neg = [];
    for (const x of nums) { if (x > 0) pos.push(x); else neg.push(x); }
    const res = [];
    for (let i = 0; i < pos.length; i++) { res.push(pos[i]); res.push(neg[i]); }
    return res;
};
