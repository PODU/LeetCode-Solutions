// nums[i] * nums[anc] is a perfect square iff both numbers share the same squarefree part (product of primes with odd
// exponent). Reduce every value to its squarefree part via a smallest-prime-factor sieve. DFS from the root keeping a
// tally of the squarefree parts of the ancestors currently on the path; entering node i, t_i is how many ancestors
// iterative DFS avoids stack overflow at n = 1e5. O(n log(maxVal))
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} nums
 * @return {number}
 */
var sumOfAncestors = function (n, edges, nums) {
  const MAX = 100001;
  const spf = new Int32Array(MAX);
  for (let i = 2; i < MAX; i++) if (spf[i] === 0) for (let j = i; j < MAX; j += i) if (spf[j] === 0) spf[j] = i;
  const squarefree = (v) => {
    let sf = 1;
    while (v > 1) {
      const p = spf[v]; let c = 0;
      while (v % p === 0) { v = (v / p) | 0; c ^= 1; }
      if (c) sf *= p;
    }
    return sf;
  };
  const sf = new Int32Array(n);
  for (let i = 0; i < n; i++) sf[i] = squarefree(nums[i]);

  const head = new Int32Array(n).fill(-1);
  const nxt = new Int32Array(2 * (n - 1 > 0 ? n - 1 : 0));
  const to = new Int32Array(2 * (n - 1 > 0 ? n - 1 : 0));
  let ec = 0;
  const addEdge = (u, v) => { to[ec] = v; nxt[ec] = head[u]; head[u] = ec++; };
  for (const [u, v] of edges) { addEdge(u, v); addEdge(v, u); }

  const tally = new Map();
  let answer = 0;
  // iterative DFS with enter/exit events
  const stackNode = [0], stackParent = [-1], stackPhase = [0];
  while (stackNode.length) {
    const node = stackNode.pop(), parent = stackParent.pop(), phase = stackPhase.pop();
    const key = sf[node];
    if (phase === 0) {
      answer += (tally.get(key) || 0); // ancestors sharing this squarefree part
      tally.set(key, (tally.get(key) || 0) + 1);
      stackNode.push(node); stackParent.push(parent); stackPhase.push(1); // schedule exit
      for (let e = head[node]; e !== -1; e = nxt[e]) {
        const child = to[e];
        if (child !== parent) { stackNode.push(child); stackParent.push(node); stackPhase.push(0); }
      }
    } else {
      tally.set(key, tally.get(key) - 1);
    }
  }
  return answer;
};
