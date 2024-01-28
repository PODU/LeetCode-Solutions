/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var maximizeXor = function(nums, queries) {
    const BITS = 30;
    const sorted = [...nums].sort((a, b) => a - b);
    const q = queries.map(([x, m], i) => [x, m, i]).sort((a, b) => a[1] - b[1]);
    const children = [[-1, -1]];
    let size = 0; // number of inserted values
    const insert = num => {
        size++;
        let node = 0;
        for (let bit = BITS; bit >= 0; bit--) {
            const b = (num >> bit) & 1;
            if (children[node][b] === -1) {
                children.push([-1, -1]);
                children[node][b] = children.length - 1;
            }
            node = children[node][b];
        }
    };
    const query = x => {
        let node = 0, res = 0;
        for (let bit = BITS; bit >= 0; bit--) {
            const b = (x >> bit) & 1;
            const want = b ^ 1;
            if (children[node][want] !== -1) { res |= 1 << bit; node = children[node][want]; }
            else node = children[node][b];
        }
        return res;
    };
    const ans = new Array(queries.length);
    let idx = 0;
    for (const [x, m, i] of q) {
        while (idx < sorted.length && sorted[idx] <= m) insert(sorted[idx++]);
        ans[i] = size === 0 ? -1 : query(x);
    }
    return ans;
};
