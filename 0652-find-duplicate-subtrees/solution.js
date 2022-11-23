/**
 * @param {TreeNode} root
 * @return {TreeNode[]}
 */
var findDuplicateSubtrees = function(root) {
    const idOf = new Map(); // triple key -> subtree id
    const count = new Map(); // subtree id -> occurrences
    const result = [];
    let nextId = 1;

    const dfs = (node) => {
        if (!node) return 0; // 0 is the id for the empty subtree

        const left = dfs(node.left);
        const right = dfs(node.right);
        const key = left + ',' + node.val + ',' + right;

        let id = idOf.get(key);
        if (id === undefined) {
            id = nextId++;
            idOf.set(key, id);
        }

        const c = (count.get(id) || 0) + 1;
        count.set(id, c);
        if (c === 2) result.push(node);

        return id;
    };

    dfs(root);
    return result;
};
