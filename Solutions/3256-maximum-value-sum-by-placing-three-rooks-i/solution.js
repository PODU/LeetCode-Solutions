// a 2-rook state whose columns avoid the current row's candidate column. O(m * n)
/**
 * @param {number[][]} board
 * @return {number}
 */
var maximumValueSum = function (board) {
  const m = board.length, n = board[0].length;
  const NEG = -Infinity;
  const K = 6;

  const prune = (list) => {
    const best = new Map();
    for (const st of list) {
      const key = st.cols.length === 1 ? '' + st.cols[0] : (st.cols[0] < st.cols[1] ? st.cols[0] + ',' + st.cols[1] : st.cols[1] + ',' + st.cols[0]);
      const cur = best.get(key);
      if (cur === undefined || st.s > cur.s) best.set(key, st);
    }
    const arr = Array.from(best.values());
    arr.sort((a, b) => b.s - a.s);
    if (arr.length > K) arr.length = K;
    return arr;
  };

  let f1 = [], f2 = [], ans = NEG;
  for (let r = 0; r < m; r++) {
    const row = board[r];
    let t = [];
    for (let c = 0; c < n; c++) t.push([row[c], c]);
    t.sort((a, b) => b[0] - a[0]);
    const tops = t.slice(0, 3);

    for (const st of f2) {
      for (const [v, c] of tops) {
        if (c !== st.cols[0] && c !== st.cols[1]) {
          const s = st.s + v;
          if (s > ans) ans = s;
        }
      }
    }
    const newF2 = [];
    for (const st of f1) {
      for (const [v, c] of tops) {
        if (c !== st.cols[0]) newF2.push({ s: st.s + v, cols: [st.cols[0], c] });
      }
    }
    const newF1 = [];
    for (const [v, c] of tops) newF1.push({ s: v, cols: [c] });

    f2 = prune(f2.concat(newF2));
    f1 = prune(f1.concat(newF1));
  }
  return ans;
};
