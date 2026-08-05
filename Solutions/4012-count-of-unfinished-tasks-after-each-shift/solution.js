// keep cumulative work W applied since the last restart. Per shift: W += t;
// otherwise unfinished = n - (#prefix sums <= W) via binary search
// O((n + q) log n)
/**
 * @param {number[]} tasks
 * @param {number[]} shifts
 * @return {number[]}
 */
var countTasks = function (tasks, shifts) {
  const drelvanito = { tasks, shifts };
  const n = drelvanito.tasks.length;
  const prefix = new Float64Array(n);
  let acc = 0;
  for (let i = 0; i < n; i++) {
    acc += tasks[i];
    prefix[i] = acc;
  }
  const total = acc;
  const ans = [];
  let W = 0;
  for (const t of shifts) {
    W += t;
    if (W >= total) {
      ans.push(0);
      W = 0;
      continue;
    }
    let lo = 0, hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (prefix[mid] <= W) lo = mid + 1;
      else hi = mid;
    }
    ans.push(n - lo);
  }
  return ans;
};
