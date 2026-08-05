// digit DP over the digits of n (least significant first) with a carry. At each position each of a, b is either still
// position is absent). The column must satisfy (contribA + contribB + carryIn) mod 10 == digit(n). Ending is allowed
// only from position 1 onward so each number keeps at least one digit (a, b >= 1). At the top, any still-active number
// ends naturally (a valid length) and the leftover carry must be 0. States: position * carry * aActive * bActive
/**
 * @param {number} n
 * @return {number}
 */
var countNoZeroPairs = function (n) {
  const d = [];
  let x = n;
  while (x > 0) { d.push(x % 10); x = Math.floor(x / 10); }
  const L = d.length;
  const memo = new Map();
  const rec = (i, c, aAct, bAct) => {
    if (i === L) return c === 0 ? 1 : 0; // active numbers end here (length L, valid); need no carry left
    const key = ((i * 2 + c) * 2 + aAct) * 2 + bAct;
    const cached = memo.get(key);
    if (cached !== undefined) return cached;
    const di = d[i];
    const aOpts = [];
    if (aAct) { for (let da = 1; da <= 9; da++) aOpts.push([da, 1]); if (i >= 1) aOpts.push([0, 0]); }
    else aOpts.push([0, 0]);
    const bOpts = [];
    if (bAct) { for (let db = 1; db <= 9; db++) bOpts.push([db, 1]); if (i >= 1) bOpts.push([0, 0]); }
    else bOpts.push([0, 0]);
    let total = 0;
    for (const [ca, na] of aOpts) {
      for (const [cb, nb] of bOpts) {
        const sum = ca + cb + c;
        if (sum % 10 === di) total += rec(i + 1, sum >= 10 ? 1 : 0, na, nb);
      }
    }
    memo.set(key, total);
    return total;
  };
  return rec(0, 0, 1, 1);
};
