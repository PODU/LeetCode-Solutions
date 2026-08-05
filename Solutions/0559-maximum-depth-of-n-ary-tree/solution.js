// definition for a Node
// function Node(val, children) {
// this.val = val;

/**
 * @param {Node|null} root
 * @return {number}
 */
var maxDepth = function(root) {
    if (root === null) return 0;
    let best = 0;
    for (const child of root.children) {
        const d = maxDepth(child);
        if (d > best) best = d;
    }
    return best + 1;
};
