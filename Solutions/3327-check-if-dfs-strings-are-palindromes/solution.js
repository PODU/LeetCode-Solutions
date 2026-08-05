// one global post-order DFS (children in increasing order, append s[x] on exit) builds a
// fixed string T of length n. The dfs(i) string is exactly the contiguous slice of T covering
// so we only need "is T[l..r] a palindrome" for n ranges -> precompute Manacher radii and
/**
 * @param {number[]} parent
 * @param {string} s
 * @return {boolean[]}
 */
var findAnswer = function (parent, s) {
  const n = parent.length;
  const children = Array.from({ length: n }, () => []);
  for (let i = 1; i < n; i++) children[parent[i]].push(i);

  const size = new Int32Array(n).fill(1);
  const rpos = new Int32Array(n); // post-order index of each node
  const T = new Uint8Array(n);
  const st = [0];
  const ci = new Int32Array(n);
  let idx = 0;
  while (st.length) {
    const x = st[st.length - 1];
    if (ci[x] < children[x].length) {
      st.push(children[x][ci[x]++]);
    } else {
      T[idx] = s.charCodeAt(x) - 97;
      rpos[x] = idx;
      idx++;
      st.pop();
      if (parent[x] !== -1) size[parent[x]] += size[x];
    }
  }

  // manacher on T (numeric)
  const d1 = new Int32Array(n); // odd: palindrome [i-d1+1, i+d1-1]
  for (let i = 0, l = 0, r = -1; i < n; i++) {
    let k = (i > r) ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && T[i - k] === T[i + k]) k++;
    d1[i] = k;
    if (i + k - 1 > r) { l = i - k + 1; r = i + k - 1; }
  }
  const d2 = new Int32Array(n); // even: palindrome [i-d2, i+d2-1]
  for (let i = 0, l = 0, r = -1; i < n; i++) {
    let k = (i > r) ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && T[i - k - 1] === T[i + k]) k++;
    d2[i] = k;
    if (i + k - 1 > r) { l = i - k; r = i + k - 1; }
  }

  const isPal = (l, r) => {
    const len = r - l + 1;
    if (len & 1) {
      const c = (l + r) >> 1;
      return d1[c] >= (len + 1) >> 1;
    } else {
      const c = (l + r + 1) >> 1; // right of the two centres
      return d2[c] >= (len >> 1);
    }
  };

  const ans = new Array(n);
  for (let i = 0; i < n; i++) {
    const r = rpos[i], l = r - size[i] + 1;
    ans[i] = isPal(l, r);
  }
  return ans;
};
