// covered. Process each num once, letting it cover any single subset (mask) it is cheaply raised to:
/**
 * @param {number[]} nums
 * @param {number[]} target
 * @return {number}
 */
var minimumIncrements = function (nums, target) {
  const t = target.length;
  const full = 1 << t;
  const gcd = (a, b) => { while (b) { const r = a % b; a = b; b = r; } return a; };
  // lcm of each subset
  const lcmMask = new Array(full);
  lcmMask[0] = 1n;
  for (let m = 1; m < full; m++) {
    let L = 1n;
    for (let j = 0; j < t; j++) if (m & (1 << j)) { const g = gcd(L, BigInt(target[j])); L = L / g * BigInt(target[j]); }
    lcmMask[m] = L;
  }
  const INF = Infinity;
  let dp = new Array(full).fill(INF);
  dp[0] = 0;
  const cost = new Array(full);
  for (const num of nums) {
    const nb = BigInt(num);
    cost[0] = 0;
    for (let m = 1; m < full; m++) {
      const L = lcmMask[m];
      const rem = nb % L;
      cost[m] = rem === 0n ? 0 : Number(L - rem);
    }
    const ndp = dp.slice();
    for (let cov = 0; cov < full; cov++) {
      if (dp[cov] === INF) continue;
      const base = dp[cov];
      for (let m = 1; m < full; m++) {
        const nc = base + cost[m];
        const to = cov | m;
        if (nc < ndp[to]) ndp[to] = nc;
      }
    }
    dp = ndp;
  }
  return dp[full - 1];
};
