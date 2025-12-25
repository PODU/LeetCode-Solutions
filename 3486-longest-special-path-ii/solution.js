// A special path is a downward path whose node values are all distinct except at most one value that
// may repeat. Do a DFS keeping the root-to-node path; lastSeen[value] = its depth on the path. Each
// contain that value twice). The strictly-distinct window starts at top1 = the largest barrier; a
// second-largest barrier. The relaxed window [top2, depth] is the longest special path ending here:
/**
 * @param {number[][]} edges
 * @param {number[]} nums
 * @return {number[]}
 */
var longestSpecialPath = function (edges, nums) {
  const n = nums.length;
  const head = new Int32Array(n).fill(-1);
  const nxt = new Int32Array(2 * (n - 1));
  const to = new Int32Array(2 * (n - 1));
  const wt = new Int32Array(2 * (n - 1));
  let ec = 0;
  for (const [u, v, w] of edges) {
    to[ec] = v; wt[ec] = w; nxt[ec] = head[u]; head[u] = ec++;
    to[ec] = u; wt[ec] = w; nxt[ec] = head[v]; head[v] = ec++;
  }
  let maxV = 0;
  for (const x of nums) if (x > maxV) maxV = x;
  const lastSeen = new Int32Array(maxV + 1).fill(-1);
  const dist = new Float64Array(n + 1);

  let top1 = 0, top2 = 0;
  let maxLen = 0, minNodes = 1;

  const stNode = new Int32Array(n), stPar = new Int32Array(n), stIter = new Int32Array(n), stDepth = new Int32Array(n);
  const stT1 = new Int32Array(n), stT2 = new Int32Array(n), stSaved = new Int32Array(n);
  let sp = 0;
  const enter = (node, parent, depth, distVal) => {
    dist[depth] = distVal;
    const v = nums[node];
    const prev = lastSeen[v];
    stT1[sp] = top1; stT2[sp] = top2; stSaved[sp] = prev;
    lastSeen[v] = depth;
    if (prev >= 0) {
      const b = prev + 1;
      if (b > top1) { top2 = top1; top1 = b; }
      else if (b > top2) top2 = b;
    }
    const len = distVal - dist[top2];
    const nodes = depth - top2 + 1;
    if (len > maxLen) { maxLen = len; minNodes = nodes; }
    else if (len === maxLen && nodes < minNodes) minNodes = nodes;
    stNode[sp] = node; stPar[sp] = parent; stIter[sp] = head[node]; stDepth[sp] = depth; sp++;
  };
  enter(0, -1, 0, 0);
  while (sp > 0) {
    const i = sp - 1;
    let e = stIter[i];
    while (e !== -1 && to[e] === stPar[i]) e = nxt[e];
    if (e === -1) {
      lastSeen[nums[stNode[i]]] = stSaved[i];
      top1 = stT1[i]; top2 = stT2[i];
      sp--;
      continue;
    }
    stIter[i] = nxt[e];
    enter(to[e], stNode[i], stDepth[i] + 1, dist[stDepth[i]] + wt[e]);
  }
  return [maxLen, minNodes];
};
