/**
 * @param {number} n
 * @param {number[]} sums
 * @return {number[]}
 */
// sort the 2^n subset sums. The gap d = sums[1] - sums[0] is the
var recoverArray = function(n, sums) {
    let cur = sums.slice().sort((a, b) => a - b);
    const res = [];
    for (let iter = 0; iter < n; iter++) {
        const d = cur[1] - cur[0];
        const m = cur.length;
        const pos = new Map();
        for (let i = 0; i < m; i++) {
            if (!pos.has(cur[i])) pos.set(cur[i], []);
            pos.get(cur[i]).push(i);
        }
        const ptr = new Map();
        const used = new Uint8Array(m);
        const left = [], right = [];
        for (let i = 0; i < m; i++) {
            if (used[i]) continue;
            used[i] = 1;
            left.push(cur[i]);
            const y = cur[i] + d;
            const arr = pos.get(y);
            let p = ptr.get(y) || 0;
            while (used[arr[p]]) p++;
            used[arr[p]] = 1;
            ptr.set(y, p + 1);
            right.push(y);
        }
        let leftHasZero = false;
        for (const x of left) if (x === 0) { leftHasZero = true; break; }
        if (leftHasZero) { res.push(d); cur = left; }
        else { res.push(-d); cur = right; }
    }
    return res;
};
