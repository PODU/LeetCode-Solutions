/**
 * @param {number[]} nums
 * @return {number}
 */
var maxGoodNumber = function (nums) {
  const b = nums.map(x => x.toString(2));
  const perms = [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
  let best = 0;
  for (const [x, y, z] of perms) {
    const v = parseInt(b[x] + b[y] + b[z], 2);
    if (v > best) best = v;
  }
  return best;
};
