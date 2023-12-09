/**
 * @param {number[][]} points
 * @return {number}
 */
// prim's MST on the complete graph with Manhattan-distance edges,
var minCostConnectPoints = function(points) {
    const n = points.length;
    const minDist = new Array(n).fill(Infinity);
    const inTree = new Uint8Array(n);
    minDist[0] = 0;
    let total = 0;
    for (let iter = 0; iter < n; iter++) {
        let u = -1;
        for (let v = 0; v < n; v++) {
            if (!inTree[v] && (u === -1 || minDist[v] < minDist[u])) u = v;
        }
        inTree[u] = 1;
        total += minDist[u];
        for (let v = 0; v < n; v++) {
            if (!inTree[v]) {
                const d = Math.abs(points[u][0] - points[v][0]) + Math.abs(points[u][1] - points[v][1]);
                if (d < minDist[v]) minDist[v] = d;
            }
        }
    }
    return total;
};
