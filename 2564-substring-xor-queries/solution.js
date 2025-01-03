/**
 * @param {string} s
 * @param {number[][]} queries
 * @return {number[][]}
 */
var substringXorQueries = function(s, queries) {
    const n = s.length;
    const best = new Map(); // value -> [left, right]
    for (let i = 0; i < n; i++) {
        if (s[i] === '0') {
            if (!best.has(0)) best.set(0, [i, i]);
            continue;
        }
        let val = 0;
        for (let len = 0; len < 31 && i + len < n; len++) {
            val = val * 2 + (s.charCodeAt(i + len) - 48);
            if (!best.has(val)) best.set(val, [i, i + len]);
        }
    }
    return queries.map(([first, second]) => {
        const target = first ^ second;
        return best.has(target) ? best.get(target) : [-1, -1];
    });
};
