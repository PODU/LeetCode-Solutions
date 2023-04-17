/**
 * @param {TreeNode} root
 * @return {number}
 */
var minCameraCover = function(root) {
    let cameras = 0;

    const dfs = (node) => {
        if (node === null) return 1; // null is covered
        const l = dfs(node.left);
        const r = dfs(node.right);
        if (l === 0 || r === 0) {
            cameras++;
            return 2; // must place camera here
        }
        if (l === 2 || r === 2) return 1; // covered by a child camera
        return 0; // covered by neither; rely on parent
    };

    if (dfs(root) === 0) cameras++;
    return cameras;
};
