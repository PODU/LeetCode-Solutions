// it is always optimal to focus-fire one enemy at a time (exchange argument). Enemy i
// needs t_i = ceil(health[i]/power) seconds to kill and deals damage[i] each second it
// is alive, i.e. until its cumulative kill time. So total = sum damage[i] * (prefix sum
// of kill times in the chosen order) -- the classic minimum weighted completion time,
// minimized by ordering jobs (time t_i, weight damage_i) by t_i/damage_i ascending:
// a before b iff t_a * damage_b < t_b * damage_a. Accumulate with BigInt (up to ~1e18)
/**
 * @param {number} power
 * @param {number[]} damage
 * @param {number[]} health
 * @return {number}
 */
var minDamage = function (power, damage, health) {
  const n = damage.length;
  const idx = Array.from({ length: n }, (_, i) => i);
  const t = health.map(h => Math.ceil(h / power));
  idx.sort((a, b) => t[a] * damage[b] - t[b] * damage[a]);
  let acc = 0n, total = 0n;
  for (const i of idx) {
    acc += BigInt(t[i]);
    total += BigInt(damage[i]) * acc;
  }
  return Number(total);
};
