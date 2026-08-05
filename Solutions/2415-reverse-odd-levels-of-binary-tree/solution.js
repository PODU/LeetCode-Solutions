/**
 * @param {TreeNode} root
 * @return {TreeNode}
 */
// BFS level by level. Collect the nodes at each level; on odd levels, reverse the
var reverseOddLevels = function(root) {
    let level = 0, q = [root];
    while (q.length && q[0]) {
        if (level % 2 === 1) {
            let lo = 0, hi = q.length - 1;
            while (lo < hi) { const t = q[lo].val; q[lo].val = q[hi].val; q[hi].val = t; lo++; hi--; }
        }
        const nq = [];
        for (const node of q) {
            if (node.left) { nq.push(node.left); nq.push(node.right); }
        }
        q = nq;
        level++;
    }
    return root;
};
