/**
 * @param {number[]} cards
 * @return {boolean}
 */
var judgePoint24 = function (cards) {
  const EPS = 1e-6;

  const solve = (nums) => {
    if (nums.length === 1) {
      return Math.abs(nums[0] - 24) < EPS;
    }
    for (let i = 0; i < nums.length; i++) {
      for (let j = 0; j < nums.length; j++) {
        if (i === j) continue;
        const a = nums[i];
        const b = nums[j];
        // remaining numbers after removing indices i and j
        const rest = [];
        for (let k = 0; k < nums.length; k++) {
          if (k !== i && k !== j) rest.push(nums[k]);
        }
        const results = [a + b, a - b, a * b];
        if (Math.abs(b) > EPS) results.push(a / b);
        for (const r of results) {
          rest.push(r);
          if (solve(rest)) return true;
          rest.pop();
        }
      }
    }
    return false;
  };

  return solve(cards.map(Number));
};
