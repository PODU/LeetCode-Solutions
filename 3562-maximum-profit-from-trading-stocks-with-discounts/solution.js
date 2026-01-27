// tree knapsack. The discount for a node depends only on whether its parent bought, so solve(node)
// returns two budget-indexed profit arrays: one assuming the node is NOT discounted (parent didn't buy),
// discount. Merge children arrays as independent knapsacks (arr[b] = best profit with cost <= b), then
// combine the buy / skip options and keep the prefix-max. O(n * budget^2)
/**
 * @param {number} n
 * @param {number[]} present
 * @param {number[]} future
 * @param {number[][]} hierarchy
 * @param {number} budget
 * @return {number}
 */
var maxProfit = function (n, present, future, hierarchy, budget) {
  const children = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of hierarchy) children[u].push(v);
  const B = budget;
  const NEG = -1;
  // merge two "at most b" profit arrays via max convolution
  const mergeInto = (acc, arr) => {
    const res = new Array(B + 1).fill(0);
    for (let b = 0; b <= B; b++) {
      let best = 0;
      for (let i = 0; i <= b; i++) {
        const v = acc[i] + arr[b - i];
        if (v > best) best = v;
      }
      res[b] = best;
    }
    return res;
  };

  const order = [];
  const stack = [1];
  while (stack.length) { const u = stack.pop(); order.push(u); for (const c of children[u]) stack.push(c); }
  const resFalse = new Array(n + 1); // solve(node, disc=false)
  const resTrue = new Array(n + 1); // solve(node, disc=true)

  for (let oi = order.length - 1; oi >= 0; oi--) {
    const u = order[oi];
    let mergedFalse = new Array(B + 1).fill(0);
    let mergedTrue = new Array(B + 1).fill(0);
    for (const c of children[u]) {
      mergedFalse = mergeInto(mergedFalse, resFalse[c]);
      mergedTrue = mergeInto(mergedTrue, resTrue[c]);
    }
    const build = (disc) => {
      const cost = disc ? (present[u - 1] >> 1) : present[u - 1];
      const profit = future[u - 1] - cost;
      const out = new Array(B + 1);
      for (let b = 0; b <= B; b++) {
        let best = mergedFalse[b]; // do not buy -> children not discounted
        if (b >= cost) {
          const cand = profit + mergedTrue[b - cost]; // buy -> children discounted
          if (cand > best) best = cand;
        }
        out[b] = best;
      }
      // prefix max so out[b] = best with cost <= b
      for (let b = 1; b <= B; b++) if (out[b - 1] > out[b]) out[b] = out[b - 1];
      return out;
    };
    resFalse[u] = build(false);
    resTrue[u] = build(true);
  }
  return resFalse[1][B];
};
