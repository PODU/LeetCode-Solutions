/**
 * @param {number[][]} segments
 * @return {number[][]}
 */
// difference array over color sums keyed by coordinate. Each segment
var splitPainting = function(segments) {
    const delta = new Map();
    for (const [s, e, c] of segments) {
        delta.set(s, (delta.get(s) || 0) + c);
        delta.set(e, (delta.get(e) || 0) - c);
    }
    const points = [...delta.keys()].sort((a, b) => a - b);
    const res = [];
    let running = 0;
    for (let i = 0; i < points.length - 1; i++) {
        running += delta.get(points[i]);
        if (running === 0) continue;
        res.push([points[i], points[i + 1], running]);
    }
    return res;
};
