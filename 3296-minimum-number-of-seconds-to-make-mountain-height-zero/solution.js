// binary search the time T. Within T, worker with rate w can reduce x units where
// w*(1+2+...+x) = w*x*(x+1)/2 <= T, so x = floor of the positive root of w*x*(x+1)/2 = T
// sum the x over workers; T is feasible iff the total reduction >= mountainHeight
/**
 * @param {number} mountainHeight
 * @param {number[]} workerTimes
 * @return {number}
 */
var minNumberOfSeconds = function (mountainHeight, workerTimes) {
  const H = mountainHeight;
  let minW = Infinity;
  for (const w of workerTimes) if (w < minW) minW = w;
  // upper bound: a single fastest worker does the whole mountain
  let lo = 1, hi = minW * H * (H + 1) / 2;
  const maxUnits = (w, T) => {
    // largest x with w*x*(x+1)/2 <= T
    let x = Math.floor((Math.sqrt(8 * (T / w) + 1) - 1) / 2);
    while (w * (x + 1) * (x + 2) / 2 <= T) x++;
    while (x > 0 && w * x * (x + 1) / 2 > T) x--;
    return x;
  };
  const feasible = (T) => {
    let total = 0;
    for (const w of workerTimes) {
      total += maxUnits(w, T);
      if (total >= H) return true;
    }
    return total >= H;
  };
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (feasible(mid)) hi = mid; else lo = mid + 1;
  }
  return lo;
};
