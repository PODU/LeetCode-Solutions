// min deletions = number of adjacent equal pairs inside [l, r] (keep one per
// touches e[j-1], e[j]. O((n + q) log n)
/**
 * @param {string} s
 * @param {number[][]} queries
 * @return {number[]}
 */
var minDeletions = function (s, queries) {
  const n = s.length;
  const arr = s.split('');
  const bit = new Int32Array(n + 1);
  const add = (i, d) => { for (i++; i <= n; i += i & -i) bit[i] += d; };
  const qry = i => { let t = 0; for (i++; i > 0; i -= i & -i) t += bit[i]; return t; };
  const e = new Uint8Array(n); // e[i] = arr[i]==arr[i+1], defined for i < n-1
  for (let i = 0; i + 1 < n; i++) {
    if (arr[i] === arr[i + 1]) { e[i] = 1; add(i, 1); }
  }
  const setE = (i, val) => {
    if (i < 0 || i + 1 >= n) return;
    if (e[i] !== val) { add(i, val - e[i]); e[i] = val; }
  };
  const ans = [];
  for (const q of queries) {
    if (q[0] === 1) {
      const j = q[1];
      arr[j] = arr[j] === 'A' ? 'B' : 'A';
      setE(j - 1, j - 1 >= 0 && arr[j - 1] === arr[j] ? 1 : 0);
      setE(j, j + 1 < n && arr[j] === arr[j + 1] ? 1 : 0);
    } else {
      const l = q[1], r = q[2];
      ans.push(r > l ? qry(r - 1) - (l > 0 ? qry(l - 1) : 0) : 0);
    }
  }
  return ans;
};
