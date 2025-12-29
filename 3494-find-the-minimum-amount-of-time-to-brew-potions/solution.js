// wizard prefix sums pre[i] = skill[0..i]. Potion j (no-wait) occupies wizard i during
// is free: start_{j+1} = start_j + max_i (mana[j]*pre[i] - mana[j+1]*pre[i-1]) (pre[-1]=0). The answer
/**
 * @param {number[]} skill
 * @param {number[]} mana
 * @return {number}
 */
var minTime = function (skill, mana) {
  const n = skill.length, m = mana.length;
  const pre = new Float64Array(n);
  let s = 0;
  for (let i = 0; i < n; i++) { s += skill[i]; pre[i] = s; }
  let start = 0;
  for (let j = 1; j < m; j++) {
    let delta = -Infinity;
    let prevPre = 0;
    for (let i = 0; i < n; i++) {
      const v = mana[j - 1] * pre[i] - mana[j] * prevPre;
      if (v > delta) delta = v;
      prevPre = pre[i];
    }
    start += delta;
  }
  return start + mana[m - 1] * pre[n - 1];
};
