// A special path is a downward (ancestor->descendant) path whose node values are all distinct. DFS
// keeping the current root-to-node path as a stack of cumulative distances, plus lastSeen[value] =
// its depth on the current path and a `top` index for the deepest valid window start. Entering a
// node with value v: if v last appeared at depth >= top, move top to that depth + 1; the current
// special path is path[top..depth], with length dist[depth]-dist[top] and (depth-top+1) nodes
// track the max length and, on ties, the fewest nodes. Restore lastSeen and top on backtrack
// iterative DFS to avoid recursion limits. O(n)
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
  for (const [u, v, w] of edges) { to[ec] = v; wt[ec] = w; nxt[ec] = head[u]; head[u] = ec++; to[ec] = u; wt[ec] = w; nxt[ec] = head[v]; head[v] = ec++; }

  const dist = new Float64Array(n + 1); // dist[depth]
  const nodeAt = new Int32Array(n + 1);
  const lastSeen = new Map();

  let maxLen = 0, minNodes = 1;
  let top = 0;

  // iterative DFS: frame = {node, parent, edgeIter, depth, savedTop, savedLast, hasSaved}
  const stNode = new Int32Array(n), stPar = new Int32Array(n), stIter = new Int32Array(n), stDepth = new Int32Array(n);
  const stSavedTop = new Int32Array(n), stSavedLast = new Float64Array(n);
  let sp = 0;
  // enter node 0 at depth 0
  const enter = (node, parent, depth, distVal) => {
    dist[depth] = distVal; nodeAt[depth] = node;
    const v = nums[node];
    const prev = lastSeen.has(v) ? lastSeen.get(v) : -1;
    stSavedTop[sp] = top;
    stSavedLast[sp] = prev;
    if (prev >= top) top = prev + 1;
    lastSeen.set(v, depth);
    const len = distVal - dist[top];
    const nodes = depth - top + 1;
    if (len > maxLen) { maxLen = len; minNodes = nodes; }
    else if (len === maxLen && nodes < minNodes) minNodes = nodes;
    stNode[sp] = node; stPar[sp] = parent; stIter[sp] = head[node]; stDepth[sp] = depth; sp++;
  };
  enter(0, -1, 0, 0);
  while (sp > 0) {
    const i = sp - 1;
    let e = stIter[i];
    // skip parent edges
    while (e !== -1 && to[e] === stPar[i]) e = nxt[e];
    if (e === -1) {
      // done with this node: restore
      const v = nums[stNode[i]];
      const prev = stSavedLast[i];
      if (prev < 0) lastSeen.delete(v); else lastSeen.set(v, prev);
      top = stSavedTop[i];
      sp--;
      continue;
    }
    stIter[i] = nxt[e]; // advance for next time
    const child = to[e];
    enter(child, stNode[i], stDepth[i] + 1, dist[stDepth[i]] + wt[e]);
  }
  return [maxLen, minNodes];
};
