/**
 * @param {number[]} forbidden
 * @param {number} a
 * @param {number} b
 * @param {number} x
 * @return {number}
 */
var minimumJumps = function(forbidden, a, b, x) {
    const blocked = new Set(forbidden);
    let bound = Math.max(x, ...forbidden) + a + b;
    // visited[pos*2 + backFlag]
    const seen = new Set();
    let queue = [[0, 0]]; // [position, cameFromBackJump]
    seen.add(0);
    let steps = 0;
    while (queue.length) {
        const next = [];
        for (const [pos, back] of queue) {
            if (pos === x) return steps;
            const fwd = pos + a;
            if (fwd <= bound && !blocked.has(fwd) && !seen.has(fwd * 2)) {
                seen.add(fwd * 2);
                next.push([fwd, 0]);
            }
            // backward jump (not allowed twice in a row)
            if (!back) {
                const bwd = pos - b;
                if (bwd >= 0 && !blocked.has(bwd) && !seen.has(bwd * 2 + 1)) {
                    seen.add(bwd * 2 + 1);
                    next.push([bwd, 1]);
                }
            }
        }
        queue = next;
        steps++;
    }
    return -1;
};
