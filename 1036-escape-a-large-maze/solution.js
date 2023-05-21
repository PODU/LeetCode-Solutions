/**
 * @param {number[][]} blocked
 * @param {number[]} source
 * @param {number[]} target
 * @return {boolean}
 */
var isEscapePossible = function(blocked, source, target) {
    const LIMIT = 1000000;
    const CAP = 20000; // > 200*199/2, max enclosable area
    const blockedSet = new Set(blocked.map(([r, c]) => r * LIMIT + c));

    const bfs = (from, to) => {
        const visited = new Set([from[0] * LIMIT + from[1]]);
        let frontier = [from];
        while (frontier.length > 0 && visited.size < CAP) {
            const next = [];
            for (const [r, c] of frontier) {
                for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
                    const nr = r + dr, nc = c + dc;
                    if (nr < 0 || nr >= LIMIT || nc < 0 || nc >= LIMIT) continue;
                    const key = nr * LIMIT + nc;
                    if (visited.has(key) || blockedSet.has(key)) continue;
                    if (nr === to[0] && nc === to[1]) return 2; // reached
                    visited.add(key);
                    next.push([nr, nc]);
                    if (visited.size >= CAP) return 1; // escaped enclosure
                }
            }
            frontier = next;
        }
        return visited.size >= CAP ? 1 : 0; // 0 = trapped
    };

    const s = bfs(source, target);
    if (s === 0) return false;
    if (s === 2) return true;
    return bfs(target, source) !== 0;
};
