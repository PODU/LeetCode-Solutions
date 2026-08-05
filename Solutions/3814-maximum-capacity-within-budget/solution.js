// prefix top-2 capacities by cost; each machine pairs with the best earlier
// (cost <= budget - cost - 1) partner that is not itself. O(n + budget)
/**
 * @param {number[]} costs
 * @param {number[]} capacity
 * @param {number} budget
 * @return {number}
 */
var maxCapacity = function (costs, capacity, budget) {
  const n = costs.length;
  const C = 200001;
  const v1 = new Float64Array(C).fill(-1), v2 = new Float64Array(C).fill(-1);
  const i1 = new Int32Array(C).fill(-1);
  const upd = (c, cap, idx) => {
    if (cap > v1[c]) { v2[c] = v1[c]; v1[c] = cap; i1[c] = idx; }
    else if (cap > v2[c]) { v2[c] = cap; }
  };
  for (let i = 0; i < n; i++) if (costs[i] < C) upd(costs[i], capacity[i], i);
  for (let c = 1; c < C; c++) {
    const pv1 = v1[c - 1], pv2 = v2[c - 1], pi1 = i1[c - 1];
    if (pv1 > v1[c]) {
      v2[c] = Math.max(v1[c], pv2);
      v1[c] = pv1; i1[c] = pi1;
    } else {
      if (pv1 > v2[c]) v2[c] = pv1;
    }
  }
  let best = 0;
  for (let i = 0; i < n; i++) {
    if (costs[i] < budget) {
      best = Math.max(best, capacity[i]); // single
      const limit = budget - costs[i] - 1;
      if (limit >= 0) {
        const c = Math.min(limit, C - 1);
        if (v1[c] >= 0) {
          const partner = i1[c] === i ? v2[c] : v1[c];
          if (partner >= 0) best = Math.max(best, capacity[i] + partner);
        }
      }
    }
  }
  return best;
};
