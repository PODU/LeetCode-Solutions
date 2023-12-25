/**
 * @param {string} s
 * @param {number} a
 * @param {number} b
 * @return {string}
 */
// the reachable state space is small (bounded rotations and digit
var findLexSmallestString = function(s, a, b) {
    const n = s.length;
    const seen = new Set([s]);
    let best = s;
    const queue = [s];
    const addOp = str => {
        const arr = str.split('');
        for (let i = 1; i < n; i += 2) arr[i] = String((+arr[i] + a) % 10);
        return arr.join('');
    };
    const rotOp = str => str.slice(n - b) + str.slice(0, n - b);
    while (queue.length) {
        const cur = queue.pop();
        if (cur < best) best = cur;
        for (const nxt of [addOp(cur), rotOp(cur)]) {
            if (!seen.has(nxt)) { seen.add(nxt); queue.push(nxt); }
        }
    }
    return best;
};
