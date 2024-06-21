/**
 * @param {number} n
 * @param {number[][]} restrictions
 * @param {number[][]} requests
 * @return {boolean[]}
 */
// union-find, but a merge is only allowed if it does not connect any
var friendRequests = function(n, restrictions, requests) {
    const par = new Int32Array(n);
    for (let i = 0; i < n; i++) par[i] = i;
    const find = (x) => { while (par[x] !== x) { par[x] = par[par[x]]; x = par[x]; } return x; };
    const res = [];
    for (const [u, v] of requests) {
        const ru = find(u), rv = find(v);
        if (ru === rv) { res.push(true); continue; }
        let ok = true;
        for (const [x, y] of restrictions) {
            const rx = find(x), ry = find(y);
            if ((ru === rx && rv === ry) || (ru === ry && rv === rx)) { ok = false; break; }
        }
        if (ok) { par[ru] = rv; res.push(true); }
        else res.push(false);
    }
    return res;
};
