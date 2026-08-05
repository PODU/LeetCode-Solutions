// try group size g from minFreq down: each frequency f splits into ceil(f/(g+1))
// i.e. ceil(f/(g+1))*g <= f. First feasible g gives the minimum total. O(distinct * minFreq)
/**
 * @param {number[]} balls
 * @return {number}
 */
var minGroupsForValidAssignment = function (balls) {
  const freq = new Map();
  for (const b of balls) freq.set(b, (freq.get(b) || 0) + 1);
  const fs = [...freq.values()];
  const minF = Math.min(...fs);
  for (let g = minF; g >= 1; g--) {
    let total = 0, ok = true;
    for (const f of fs) {
      const groups = Math.ceil(f / (g + 1));
      if (groups * g > f) { ok = false; break; }
      total += groups;
    }
    if (ok) return total;
  }
  return balls.length;
};
