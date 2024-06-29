/**
 * @param {TreeNode} root
 * @param {number} startValue
 * @param {number} destValue
 * @return {string}
 */
var getDirections = function(root, startValue, destValue) {
    const par = new Map(); // val -> { p: parentVal, d: direction }
    const stack = [[root, null, null]];
    while (stack.length) {
        const [nd, pv, d] = stack.pop();
        par.set(nd.val, { p: pv, d });
        if (nd.left) stack.push([nd.left, nd.val, 'L']);
        if (nd.right) stack.push([nd.right, nd.val, 'R']);
    }
    const pathTo = (v) => {
        const arr = [];
        let cur = v;
        while (par.get(cur).p !== null) { arr.push(par.get(cur).d); cur = par.get(cur).p; }
        return arr.reverse();
    };
    const p1 = pathTo(startValue), p2 = pathTo(destValue);
    let i = 0;
    while (i < p1.length && i < p2.length && p1[i] === p2[i]) i++;
    return 'U'.repeat(p1.length - i) + p2.slice(i).join('');
};
