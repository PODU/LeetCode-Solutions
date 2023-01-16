/**
 * @param {number[][]} graph
 * @return {boolean}
 */
var isBipartite = function(graph) {
  const n = graph.length;
  const color = new Array(n).fill(-1);

  for (let start = 0; start < n; start++) {
    if (color[start] !== -1) continue; // already visited in a component
    color[start] = 0;
    const queue = [start];
    let head = 0;
    while (head < queue.length) {
      const node = queue[head++];
      for (const next of graph[node]) {
        if (color[next] === -1) {
          color[next] = color[node] ^ 1;
          queue.push(next);
        } else if (color[next] === color[node]) {
          return false;
        }
      }
    }
  }

  return true;
};
