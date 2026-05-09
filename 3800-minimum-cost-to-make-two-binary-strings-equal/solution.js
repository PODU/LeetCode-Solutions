// mismatches split into A (s=0,t=1) and B (s=1,t=0). An A-B pair fixes with
// one in-string swap; a same-type pair with cross+swap or two flips; a
// leftover single needs a flip. O(n)
/**
 * @param {string} s
 * @param {string} t
 * @param {number} flipCost
 * @param {number} swapCost
 * @param {number} crossCost
 * @return {number}
 */
var minimumCost = function (s, t, flipCost, swapCost, crossCost) {
  let a = 0, b = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === t[i]) continue;
    if (s[i] === '0') a++; else b++;
  }
  const pairAB = Math.min(swapCost, 2 * flipCost);
  const pairSame = Math.min(2 * flipCost, crossCost + swapCost);
  const p = Math.min(a, b);
  const r = Math.abs(a - b);
  return p * pairAB + Math.floor(r / 2) * pairSame + (r % 2) * flipCost;
};
