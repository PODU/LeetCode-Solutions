/**
 * @param {number[]} nums
 * @return {number}
 */
var largestComponentSize = function(nums) {
    const MAX = 100001;
    // smallest prime factor sieve
    const spf = new Int32Array(MAX);
    for (let i = 2; i < MAX; i++) {
        if (spf[i] === 0) {
            for (let j = i; j < MAX; j += i) {
                if (spf[j] === 0) spf[j] = i;
            }
        }
    }

    const parent = new Int32Array(MAX);
    for (let i = 0; i < MAX; i++) parent[i] = i;
    const find = (x) => {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    };
    const union = (a, b) => {
        const ra = find(a), rb = find(b);
        if (ra !== rb) parent[ra] = rb;
    };

    for (const v of nums) {
        let x = v;
        let firstPrime = 0;
        while (x > 1) {
            const p = spf[x];
            if (firstPrime === 0) firstPrime = p;
            else union(firstPrime, p);
            while (x % p === 0) x /= p;
        }
    }

    const counts = new Map();
    let best = 0;
    for (const v of nums) {
        if (v === 1) continue; // no prime factors; isolated
        const root = find(spf[v]);
        const c = (counts.get(root) || 0) + 1;
        counts.set(root, c);
        if (c > best) best = c;
    }
    return Math.max(best, 1);
};
