/**
 * @param {number[][]} pairs
 * @return {number[][]}
 */
var validArrangement = function(pairs) {
    const adj = new Map();
    const outd = new Map(), ind = new Map();
    const inc = (m, k) => m.set(k, (m.get(k) || 0) + 1);
    for (const [a, b] of pairs) {
        if (!adj.has(a)) adj.set(a, []);
        adj.get(a).push(b);
        inc(outd, a); inc(ind, b);
    }
    let start = pairs[0][0];
    for (const [node, o] of outd) {
        if (o - (ind.get(node) || 0) === 1) { start = node; break; }
    }
    const ptr = new Map();
    const stack = [start];
    const order = [];
    while (stack.length) {
        const v = stack[stack.length - 1];
        const list = adj.get(v);
        let p = ptr.get(v) || 0;
        if (list && p < list.length) { ptr.set(v, p + 1); stack.push(list[p]); }
        else order.push(stack.pop());
    }
    order.reverse();
    const res = [];
    for (let i = 0; i + 1 < order.length; i++) res.push([order[i], order[i + 1]]);
    return res;
};
