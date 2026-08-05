/**
 * @param {number[]} edges
 * @param {number} node1
 * @param {number} node2
 * @return {number}
 */
var closestMeetingNode = function(edges, node1, node2) {
    const n = edges.length;
    const dist = (start) => {
        const d = new Array(n).fill(-1);
        let cur = start, step = 0;
        while (cur !== -1 && d[cur] === -1) { d[cur] = step++; cur = edges[cur]; }
        return d;
    };
    const d1 = dist(node1), d2 = dist(node2);
    let best = -1, bestCost = Infinity;
    for (let i = 0; i < n; i++) {
        if (d1[i] !== -1 && d2[i] !== -1) {
            const cost = Math.max(d1[i], d2[i]);
            if (cost < bestCost) { bestCost = cost; best = i; }
        }
    }
    return best;
};
