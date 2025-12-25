// build a trie; node.count = words passing through it, so a prefix of length = depth is common to
// `count` words. A node with count>=k+1 always keeps >=k words after removing any single word (safe at
// any i). A node with count==k is common to exactly k words, so it stays valid for word i only if word
// answer[i] = max( A, B_i ) where
// count==k nodes are scanned per word; the total on-path skips are bounded by sum of word lengths
/**
 * @param {string[]} words
 * @param {number} k
 * @return {number[]}
 */
var longestCommonPrefix = function (words, k) {
  const n = words.length;
  let total = 0;
  for (const w of words) total += w.length;
  const cap = total + 1;
  const ch = new Int32Array(cap * 26).fill(-1);
  const cnt = new Int32Array(cap);
  let nodes = 1; // node 0 = root
  const paths = new Array(n);
  for (let i = 0; i < n; i++) {
    const w = words[i]; const path = new Int32Array(w.length);
    let cur = 0;
    for (let t = 0; t < w.length; t++) {
      const c = w.charCodeAt(t) - 97;
      let nx = ch[cur * 26 + c];
      if (nx === -1) { nx = nodes++; ch[cur * 26 + c] = nx; }
      cur = nx; cnt[cur]++; path[t] = cur;
    }
    paths[i] = path;
    cnt[0]; // root count not needed
  }
  const depth = new Int32Array(nodes);
  for (let i = 0; i < n; i++) { const p = paths[i]; for (let t = 0; t < p.length; t++) depth[p[t]] = t + 1; }

  let A = -1; // deepest node with count >= k+1
  const cntEqAtDepth = new Int32Array((cap) + 1); // count of (count==k) nodes per depth
  let maxDepth = 0;
  for (let v = 1; v < nodes; v++) {
    if (cnt[v] >= k + 1) { if (depth[v] > A) A = depth[v]; }
    if (cnt[v] === k) { cntEqAtDepth[depth[v]]++; if (depth[v] > maxDepth) maxDepth = depth[v]; }
  }
  let bigDepth = -1;
  for (let d = maxDepth; d >= 1; d--) if (cntEqAtDepth[d] >= 2) { bigDepth = d; break; }
  const singleNodeAtDepth = new Int32Array(maxDepth + 2).fill(-1);
  for (let v = 1; v < nodes; v++) if (cnt[v] === k && depth[v] > bigDepth && cntEqAtDepth[depth[v]] === 1) singleNodeAtDepth[depth[v]] = v;
  const S = []; // [depth, nodeId] desc by depth
  for (let d = maxDepth; d > bigDepth; d--) if (singleNodeAtDepth[d] !== -1) S.push([d, singleNodeAtDepth[d]]);

  const ans = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    const p = paths[i], len = p.length;
    let cand = bigDepth;
    for (const [d, u] of S) {
      if (d <= cand) break;
      if (d > len) { cand = d; break; } // word too short -> u off path
      if (p[d - 1] !== u) { cand = d; break; } // path node at depth d differs -> u off path
      // else u is on path_i, skip
    }
    let best = A;
    if (cand > best) best = cand;
    ans[i] = best < 0 ? 0 : best;
  }
  return ans;
};
