/**
 * @param {number[]} nums
 * @param {number} low
 * @param {number} high
 * @return {number}
 */
// countLess(limit) returns the number of pairs whose XOR is strictly
var countPairs = function(nums, low, high) {
    const BITS = 15; // values <= 2*10^4 < 2^15
    const countLess = (limit) => {
        // trie node children stored in two parallel arrays; cnt = subtree size
        const child0 = [0], child1 = [0], cnt = [0];
        let nodes = 1;
        const newNode = () => { child0.push(0); child1.push(0); cnt.push(0); return nodes++; };
        let ans = 0;
        for (const num of nums) {
            // query: count inserted x with (x^num) < limit
            let node = 0;
            for (let b = BITS - 1; b >= 0 && node !== -1; b--) {
                const nb = (num >> b) & 1;
                const lb = (limit >> b) & 1;
                if (lb === 1) {
                    // xor bit 0 keeps us below -> all in child[nb]
                    const same = nb === 0 ? child0[node] : child1[node];
                    if (same) ans += cnt[same];
                    // continue with xor bit 1
                    node = nb === 0 ? child1[node] : child0[node];
                    if (!node) node = -1;
                } else {
                    // must keep xor bit 0
                    node = nb === 0 ? child0[node] : child1[node];
                    if (!node) node = -1;
                }
            }
            // insert num
            let cur = 0;
            for (let b = BITS - 1; b >= 0; b--) {
                const nb = (num >> b) & 1;
                if (nb === 0) { if (!child0[cur]) child0[cur] = newNode(); cur = child0[cur]; }
                else { if (!child1[cur]) child1[cur] = newNode(); cur = child1[cur]; }
                cnt[cur]++;
            }
        }
        return ans;
    };
    return countLess(high + 1) - countLess(low);
};
