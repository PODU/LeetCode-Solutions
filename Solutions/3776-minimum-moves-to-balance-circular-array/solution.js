// the needed units from the ring outward: at circular distance t there are
/**
 * @param {number[]} balance
 * @return {number}
 */
var minMoves = function (balance) {
  const n = balance.length;
  let d = -1, total = 0;
  for (let i = 0; i < n; i++) {
    total += balance[i];
    if (balance[i] < 0) d = i;
  }
  if (d === -1) return 0;
  if (total < 0) return -1;
  let need = -balance[d];
  let moves = 0;
  for (let t = 1; t < n && need > 0; t++) {
    const li = (d - t + n) % n, ri = (d + t) % n;
    let avail = balance[li] > 0 ? balance[li] : 0;
    if (ri !== li && balance[ri] > 0) avail += balance[ri];
    const take = Math.min(avail, need);
    moves += take * t;
    need -= take;
  }
  return moves;
};
