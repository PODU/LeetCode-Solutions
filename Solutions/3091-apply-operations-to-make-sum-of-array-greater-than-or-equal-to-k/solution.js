// duplications there are dup+1 copies, giving sum (1+inc)*(dup+1). Minimize
// inc+dup subject to sum >= k. Enumerate inc. O(k)
/**
 * @param {number} k
 * @return {number}
 */
var minOperations = function (k) {
  let best = Infinity;
  for (let inc = 0; inc < k; inc++) {
    const v = inc + 1;
    const dup = Math.ceil(k / v) - 1;
    if (inc + dup < best) best = inc + dup;
  }
  return best;
};
