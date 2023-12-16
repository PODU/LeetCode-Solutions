/**
 * @param {number} n
 * @param {number[][]} requests
 * @return {number}
 */
var maximumRequests = function(n, requests) {
    const r = requests.length;
    let best = 0;
    for (let mask = 0; mask < (1 << r); mask++) {
        const net = new Int32Array(n);
        let count = 0;
        for (let i = 0; i < r; i++) {
            if (mask & (1 << i)) {
                net[requests[i][0]]--;
                net[requests[i][1]]++;
                count++;
            }
        }
        if (count <= best) continue;
        let ok = true;
        for (let b = 0; b < n; b++) if (net[b] !== 0) { ok = false; break; }
        if (ok) best = count;
    }
    return best;
};
