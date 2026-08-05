// each log must end up in pieces of length <= k; there are only 3 trucks, so at most one log exceeds k
// and needs a single cut. Cutting length x into (a, x-a) costs a*(x-a), a downward parabola over the
// feasible range [x-k, k], so it is minimized at an endpoint: cut into k and x-k for cost k*(x-k)
/**
 * @param {number} n
 * @param {number} m
 * @param {number} k
 * @return {number}
 */
var minCuttingCost = function (n, m, k) {
  const cost = (x) => (x > k ? k * (x - k) : 0);
  return cost(n) + cost(m);
};
