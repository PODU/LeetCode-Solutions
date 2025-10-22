// for each node x, its new parent is the nearest ORIGINAL ancestor y with s[y] == s[x], or
// its original parent if none. Compute all new parents with one DFS that keeps, per letter,
// accumulate deepest-first (each new parent is an original ancestor, hence shallower)
/**
 * @param {number[]} parent
 * @param {string} s
 * @return {number[]}
 */
var findSubtreeSizes = function (parent, s) {
  const n = parent.length;
  const children = Array.from({ length: n }, () => []);
  for (let i = 1; i < n; i++) children[parent[i]].push(i); // ascending order

  const newPar = new Int32Array(n).fill(-1);
  const last = new Int32Array(26).fill(-1);
  const depth = new Int32Array(n);
  const stack = [[0, 0]]; // [node, phase] phase 0 = enter, using childIndex trick below
  // simpler: explicit recursion emulation
  const st = [0];
  const ci = new Int32Array(n); // child pointer
  const saved = new Int32Array(n); // saved previous last[s[x]]
  // enter root
  {
    const x = 0, c = s.charCodeAt(x) - 97;
    newPar[x] = -1;
    saved[x] = last[c]; last[c] = x;
  }
  while (st.length) {
    const x = st[st.length - 1];
    if (ci[x] < children[x].length) {
      const y = children[x][ci[x]++];
      const c = s.charCodeAt(y) - 97;
      depth[y] = depth[x] + 1;
      newPar[y] = last[c] === -1 ? parent[y] : last[c];
      saved[y] = last[c]; last[c] = y;
      st.push(y);
    } else {
      const c = s.charCodeAt(x) - 97;
      last[c] = saved[x]; // restore on exit
      st.pop();
    }
  }

  const order = Array.from({ length: n }, (_, i) => i);
  order.sort((a, b) => depth[b] - depth[a]);
  const size = new Array(n).fill(1);
  for (const x of order) if (x !== 0) size[newPar[x]] += size[x];
  return size;
};
