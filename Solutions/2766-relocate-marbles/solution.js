/**
 * @param {number[]} nums
 * @param {number[]} moveFrom
 * @param {number[]} moveTo
 * @return {number[]}
 */
var relocateMarbles = function (nums, moveFrom, moveTo) {
  const occ = new Set(nums);
  for (let i = 0; i < moveFrom.length; i++) {
    occ.delete(moveFrom[i]);
    occ.add(moveTo[i]);
  }
  return [...occ].sort((a, b) => a - b);
};
