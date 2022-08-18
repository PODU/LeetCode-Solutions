/**
 * @param {string[][]} equations
 * @param {number[]} values
 * @param {string[]} queries
 * @return {number[]}
 */
var calcEquation = function(equations, values, queries) {
  const graph = new Map();

  const addEdge = (from, to, weight) => {
    if (!graph.has(from)) graph.set(from, new Map());
    graph.get(from).set(to, weight);
  };

  for (let i = 0; i < equations.length; i++) {
    const [a, b] = equations[i];
    const v = values[i];
    addEdge(a, b, v);
    addEdge(b, a, 1 / v);
  }

  const dfs = (src, dst, visited) => {
    if (src === dst) return 1;
    visited.add(src);
    const neighbors = graph.get(src);
    for (const [next, weight] of neighbors) {
      if (visited.has(next)) continue;
      const sub = dfs(next, dst, visited);
      if (sub !== -1) return weight * sub;
    }
    return -1;
  };

  const result = [];
  for (const [src, dst] of queries) {
    if (!graph.has(src) || !graph.has(dst)) {
      result.push(-1);
    } else {
      result.push(dfs(src, dst, new Set()));
    }
  }
  return result;
};
