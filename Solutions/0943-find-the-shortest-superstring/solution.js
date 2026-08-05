/**
 * @param {string[]} words
 * @return {string}
 */
var shortestSuperstring = function(words) {
    const n = words.length;
    if (n === 1) return words[0];

    const overlap = Array.from({ length: n }, () => new Array(n).fill(0));
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            if (i === j) continue;
            const a = words[i], b = words[j];
            const max = Math.min(a.length, b.length);
            for (let k = max; k > 0; k--) {
                if (a.endsWith(b.slice(0, k))) {
                    overlap[i][j] = k;
                    break;
                }
            }
        }
    }

    const full = 1 << n;
    const dp = new Int32Array(full * n).fill(-1);
    const parent = new Int32Array(full * n).fill(-1);
    for (let j = 0; j < n; j++) dp[(1 << j) * n + j] = 0;

    for (let mask = 1; mask < full; mask++) {
        for (let j = 0; j < n; j++) {
            if (!(mask & (1 << j))) continue;
            const cur = dp[mask * n + j];
            if (cur < 0) continue;
            for (let k = 0; k < n; k++) {
                if (mask & (1 << k)) continue;
                const nmask = mask | (1 << k);
                const cand = cur + overlap[j][k];
                if (cand > dp[nmask * n + k]) {
                    dp[nmask * n + k] = cand;
                    parent[nmask * n + k] = j;
                }
            }
        }
    }

    let best = -1, last = -1;
    for (let j = 0; j < n; j++) {
        if (dp[(full - 1) * n + j] > best) {
            best = dp[(full - 1) * n + j];
            last = j;
        }
    }

    const order = [];
    let mask = full - 1;
    while (last !== -1) {
        order.push(last);
        const p = parent[mask * n + last];
        mask ^= 1 << last;
        last = p;
    }
    order.reverse();

    let result = words[order[0]];
    for (let i = 1; i < order.length; i++) {
        const ov = overlap[order[i - 1]][order[i]];
        result += words[order[i]].slice(ov);
    }
    return result;
};
