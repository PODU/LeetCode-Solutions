/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number[][]} queries
 * @return {number[]}
 */
var handleQuery = function(nums1, nums2, queries) {
    const n = nums1.length;
    const cnt = new Int32Array(4 * n); // number of ones in segment
    const size = new Int32Array(4 * n); // segment length
    const flip = new Uint8Array(4 * n); // lazy flip flag

    const build = (node, l, r) => {
        size[node] = r - l + 1;
        if (l === r) { cnt[node] = nums1[l]; return; }
        const mid = (l + r) >> 1;
        build(node * 2, l, mid);
        build(node * 2 + 1, mid + 1, r);
        cnt[node] = cnt[node * 2] + cnt[node * 2 + 1];
    };
    const applyFlip = (node) => { cnt[node] = size[node] - cnt[node]; flip[node] ^= 1; };
    const pushDown = (node) => {
        if (flip[node]) { applyFlip(node * 2); applyFlip(node * 2 + 1); flip[node] = 0; }
    };
    const update = (node, l, r, ql, qr) => {
        if (qr < l || r < ql) return;
        if (ql <= l && r <= qr) { applyFlip(node); return; }
        pushDown(node);
        const mid = (l + r) >> 1;
        update(node * 2, l, mid, ql, qr);
        update(node * 2 + 1, mid + 1, r, ql, qr);
        cnt[node] = cnt[node * 2] + cnt[node * 2 + 1];
    };

    build(1, 0, n - 1);
    let total = 0n;
    for (const v of nums2) total += BigInt(v);

    const res = [];
    for (const [type, a, b] of queries) {
        if (type === 1) update(1, 0, n - 1, a, b);
        else if (type === 2) total += BigInt(a) * BigInt(cnt[1]);
        else res.push(Number(total));
    }
    return res;
};
