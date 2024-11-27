/**
 * @param {TreeNode} root
 * @param {number[]} queries
 * @return {number[][]}
 */
var closestNodes = function(root, queries) {
    const vals = [];
    const stack = [];
    let cur = root;
    while (cur || stack.length) {
        while (cur) { stack.push(cur); cur = cur.left; }
        cur = stack.pop();
        vals.push(cur.val);
        cur = cur.right;
    }
    const n = vals.length;
    return queries.map((q) => {
        let lo = 0, hi = n - 1, mn = -1;
        while (lo <= hi) { const m = (lo + hi) >> 1; if (vals[m] <= q) { mn = vals[m]; lo = m + 1; } else hi = m - 1; }
        lo = 0; hi = n - 1; let mx = -1;
        while (lo <= hi) { const m = (lo + hi) >> 1; if (vals[m] >= q) { mx = vals[m]; hi = m - 1; } else lo = m + 1; }
        return [mn, mx];
    });
};
