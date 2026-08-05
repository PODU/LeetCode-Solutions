// node holding its min word cost and its depth (= word length). Feed target
// through the automaton once (O(n) transitions); at each position e, follow the
// dictionary-suffix chain to relax dp[e+1] = dp[e+1-len] + cost for every word
// ending there. Exact, and the single-pass walk avoids re-scanning from the root
/**
 * @param {string} target
 * @param {string[]} words
 * @param {number[]} costs
 * @return {number}
 */
var minimumCost = function (target, words, costs) {
  const n = target.length;
  let totLen = 0;
  for (const w of words) totLen += w.length;
  const maxN = totLen + 1;
  const nxt = new Int32Array(maxN * 26).fill(-1);
  const cost = new Float64Array(maxN).fill(Infinity);
  const depth = new Int32Array(maxN);
  let cnt = 1;
  for (let w = 0; w < words.length; w++) {
    let node = 0;
    const word = words[w];
    for (let c = 0; c < word.length; c++) {
      const idx = node * 26 + (word.charCodeAt(c) - 97);
      if (nxt[idx] === -1) { nxt[idx] = cnt; depth[cnt] = depth[node] + 1; cnt++; }
      node = nxt[idx];
    }
    if (costs[w] < cost[node]) cost[node] = costs[w];
  }
  const fail = new Int32Array(maxN);
  const dict = new Int32Array(maxN).fill(-1);
  const queue = new Int32Array(cnt);
  let qh = 0, qt = 0;
  for (let c = 0; c < 26; c++) {
    const v = nxt[c];
    if (v === -1) nxt[c] = 0;
    else { fail[v] = 0; dict[v] = cost[v] < Infinity ? v : -1; queue[qt++] = v; }
  }
  while (qh < qt) {
    const u = queue[qh++];
    for (let c = 0; c < 26; c++) {
      const idx = u * 26 + c, v = nxt[idx];
      if (v === -1) nxt[idx] = nxt[fail[u] * 26 + c];
      else {
        fail[v] = nxt[fail[u] * 26 + c];
        dict[v] = cost[v] < Infinity ? v : dict[fail[v]];
        queue[qt++] = v;
      }
    }
  }
  const INF = 1e18;
  for (let i = 0; i < maxN; i++) if (cost[i] === Infinity) cost[i] = INF;
  const tcodes = new Int32Array(n);
  for (let i = 0; i < n; i++) tcodes[i] = target.charCodeAt(i) - 97;
  const dp = new Float64Array(n + 1).fill(INF);
  dp[0] = 0;
  let state = 0;
  for (let e = 0; e < n; e++) {
    state = nxt[state * 26 + tcodes[e]];
    const base = e + 1;
    let best = dp[base];
    for (let t = dict[state]; t !== -1; t = dict[fail[t]]) {
      const v = dp[base - depth[t]] + cost[t];
      if (v < best) best = v;
    }
    dp[base] = best;
  }
  return dp[n] >= INF ? -1 : dp[n];
};
