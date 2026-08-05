// player p wins if some color count exceeds p. Tally per player-color, then count
/**
 * @param {number} n
 * @param {number[][]} pick
 * @return {number}
 */
var winningPlayerCount = function (n, pick) {
  const cnt = Array.from({ length: n }, () => new Array(11).fill(0));
  for (const [p, c] of pick) cnt[p][c]++;
  let win = 0;
  for (let p = 0; p < n; p++) {
    for (let c = 0; c <= 10; c++) if (cnt[p][c] > p) { win++; break; }
  }
  return win;
};
