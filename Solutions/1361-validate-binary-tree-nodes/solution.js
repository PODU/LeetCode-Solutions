/**
 * @param {number} n
 * @param {number[]} leftChild
 * @param {number[]} rightChild
 * @return {boolean}
 */
var validateBinaryTreeNodes = function(n, leftChild, rightChild) {
    const indegree = new Array(n).fill(0);
    for (let i = 0; i < n; i++) {
        for (const child of [leftChild[i], rightChild[i]]) {
            if (child !== -1 && ++indegree[child] > 1) return false;
        }
    }

    let root = -1;
    for (let i = 0; i < n; i++) {
        if (indegree[i] === 0) {
            if (root !== -1) return false;
            root = i;
        }
    }
    if (root === -1) return false;

    let visited = 0;
    const queue = [root];
    const seen = new Uint8Array(n);
    seen[root] = 1;
    for (let qi = 0; qi < queue.length; qi++) {
        const u = queue[qi];
        visited++;
        for (const child of [leftChild[u], rightChild[u]]) {
            if (child !== -1) {
                if (seen[child]) return false;
                seen[child] = 1;
                queue.push(child);
            }
        }
    }
    return visited === n;
};
