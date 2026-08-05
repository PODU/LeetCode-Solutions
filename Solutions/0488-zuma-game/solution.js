/**
 * @param {string} board
 * @param {string} hand
 * @return {number}
 */
var findMinStep = function(board, hand) {
  const memo = new Map();

  /**
   * @param {string} s
   * @return {string}
   */
  const collapse = function(s) {
    let i = 0;
    while (i < s.length) {
      let j = i;
      while (j < s.length && s[j] === s[i]) j++;
      if (j - i >= 3) {
        s = s.slice(0, i) + s.slice(j);
        i = 0; // restart to catch newly adjacent runs
      } else {
        i = j;
      }
    }
    return s;
  };

  /**
   * @param {string} b current board
   * @param {string} h sorted remaining hand
   * @return {number} min insertions to clear, or Infinity if impossible
   */
  const dfs = function(b, h) {
    if (b.length === 0) return 0;
    if (h.length === 0) return Infinity;

    const key = b + '#' + h;
    if (memo.has(key)) return memo.get(key);

    let best = Infinity;
    for (let k = 0; k < h.length; k++) {
      if (k > 0 && h[k] === h[k - 1]) continue;
      const ball = h[k];
      const nextHand = h.slice(0, k) + h.slice(k + 1);

      for (let i = 0; i <= b.length; i++) {
        // avoid redundant insertions of `ball` right after an identical ball
        if (i > 0 && b[i - 1] === ball) continue;

        let useful = false;
        if (i < b.length && b[i] === ball) {
          useful = true; // case 1: extend / clear a matching group
        } else if (i > 0 && i < b.length && b[i - 1] === b[i] && b[i - 1] !== ball) {
          useful = true; // case 2: split an existing pair with a different ball
        }
        if (!useful) continue;

        const nextBoard = collapse(b.slice(0, i) + ball + b.slice(i));
        const res = dfs(nextBoard, nextHand);
        if (res + 1 < best) best = res + 1;
      }
    }

    memo.set(key, best);
    return best;
  };

  const sortedHand = hand.split('').sort().join('');
  const ans = dfs(board, sortedHand);
  return ans === Infinity ? -1 : ans;
};
