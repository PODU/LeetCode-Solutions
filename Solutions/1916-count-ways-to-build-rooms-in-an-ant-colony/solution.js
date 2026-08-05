/**
 * @param {number[]} prevRoom
 * @return {number}
 */
var waysToBuildRooms = function(prevRoom) {
    const MOD = 1000000007n;
    const n = prevRoom.length;

    // children adjacency
    const children = Array.from({ length: n }, () => []);
    for (let i = 1; i < n; i++) children[prevRoom[i]].push(i);

    const order = new Array(n);
    order[0] = 0;
    let head = 0, tail = 1;
    while (head < tail) {
        const u = order[head++];
        for (const c of children[u]) order[tail++] = c;
    }
    const size = new Int32Array(n).fill(1);
    for (let i = n - 1; i >= 1; i--) {
        const u = order[i];
        size[prevRoom[u]] += size[u];
    }

    const modpow = (base, exp) => {
        base %= MOD;
        let r = 1n;
        while (exp > 0n) {
            if (exp & 1n) r = (r * base) % MOD;
            base = (base * base) % MOD;
            exp >>= 1n;
        }
        return r;
    };

    // n! and product of subtree sizes, both mod p
    let fact = 1n;
    for (let i = 2; i <= n; i++) fact = (fact * BigInt(i)) % MOD;
    let prod = 1n;
    for (let i = 0; i < n; i++) prod = (prod * BigInt(size[i])) % MOD;

    // answer = n! * inverse(prod)
    const ans = (fact * modpow(prod, MOD - 2n)) % MOD;
    return Number(ans);
};
