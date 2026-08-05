/**
 * @param {number[][]} wall
 * @return {number}
 */
// brick Wall A vertical line crosses a brick whenever it does not align with a brick edge
var leastBricks = function(wall) {
    const edges = new Map();
    let maxEdgeCount = 0;
    for (const row of wall) {
        let prefix = 0;
        for (let i = 0; i < row.length - 1; i++) {
            prefix += row[i];
            const count = (edges.get(prefix) || 0) + 1;
            edges.set(prefix, count);
            if (count > maxEdgeCount) maxEdgeCount = count;
        }
    }
    return wall.length - maxEdgeCount;
};
