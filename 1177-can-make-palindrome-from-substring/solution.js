/**
 * @param {string} s
 * @param {number[][]} queries
 * @return {boolean[]}
 */
var canMakePaliQueries = function(s, queries) {
    const n = s.length;
    const prefix = new Int32Array(n + 1);
    for (let i = 0; i < n; i++) {
        prefix[i + 1] = prefix[i] ^ (1 << (s.charCodeAt(i) - 97));
    }

    const popcount = (x) => {
        let c = 0;
        while (x) {
            x &= x - 1;
            c++;
        }
        return c;
    };

    return queries.map(([l, r, k]) => {
        const odds = popcount(prefix[r + 1] ^ prefix[l]);
        return (odds >> 1) <= k;
    });
};
