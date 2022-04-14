/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var subsets = function(nums) {
  const res = [[]];
  for (const num of nums) {
    const size = res.length;
    for (let i = 0; i < size; i++) {
      res.push(res[i].concat(num));
    }
  }
  return res;
};
