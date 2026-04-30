// top three values per residue class; try (3,0,0),(0,3,0),(0,0,3),(1,1,1)
/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumSum = function (nums) {
  const cls = [[], [], []];
  const a = nums.slice().sort((x, y) => y - x);
  for (const v of a) {
    const r = v % 3;
    if (cls[r].length < 3) cls[r].push(v);
  }
  let best = 0;
  for (let r = 0; r < 3; r++) {
    if (cls[r].length === 3) best = Math.max(best, cls[r][0] + cls[r][1] + cls[r][2]);
  }
  if (cls[0].length >= 1 && cls[1].length >= 1 && cls[2].length >= 1) {
    best = Math.max(best, cls[0][0] + cls[1][0] + cls[2][0]);
  }
  return best;
};
