// an alternating permutation has parities strictly alternating, so it is fixed by the parity of
// position 0. For n odd only an odd start works (odds are the majority); for n even both starts work
// required parity whose completion count still covers k, else subtract. BigInt for k and factorials
/**
 * @param {number} n
 * @param {number} k
 * @return {number[]}
 */
var permute = function (n, k) {
  const O = Math.ceil(n / 2), E = Math.floor(n / 2); // #odds, #evens among 1..n
  const fact = new Array(n + 1);
  fact[0] = 1n;
  for (let i = 1; i <= n; i++) fact[i] = fact[i - 1] * BigInt(i);
  let K = BigInt(k);
  const total = (n % 2 === 0 ? 2n : 1n) * fact[O] * fact[E];
  if (K > total) return [];

  const used = new Array(n + 1).fill(false);
  let remO = O, remE = E;
  const res = [];
  let startOdd = null;

  const compAfter = (pOdd) => pOdd ? fact[remO - 1] * fact[remE] : fact[remO] * fact[remE - 1];

  for (let pos = 0; pos < n; pos++) {
    let targetOdd; // null = both allowed (only at pos 0 for n even)
    if (pos === 0) targetOdd = (n % 2 === 1) ? true : null;
    else targetOdd = startOdd ? (pos % 2 === 0) : (pos % 2 === 1);

    let picked = -1;
    for (let v = 1; v <= n; v++) {
      if (used[v]) continue;
      const vOdd = (v & 1) === 1;
      if (targetOdd !== null && vOdd !== targetOdd) continue;
      const comp = compAfter(vOdd);
      if (K <= comp) { picked = v; if (pos === 0) startOdd = vOdd; break; }
      K -= comp;
    }
    used[picked] = true;
    if ((picked & 1) === 1) remO--; else remE--;
    res.push(picked);
  }
  return res;
};
