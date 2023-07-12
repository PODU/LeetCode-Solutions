/**
 * @param {number} n
 * @param {number} m
 * @param {number[]} group
 * @param {number[][]} beforeItems
 * @return {number[]}
 */
var sortItems = function(n, m, group, beforeItems) {
    let groupCount = m;
    for (let i = 0; i < n; i++) {
        if (group[i] === -1) group[i] = groupCount++;
    }

    const topo = (count, adj, indeg) => {
        const order = [];
        const queue = [];
        for (let i = 0; i < count; i++) {
            if (indeg[i] === 0) queue.push(i);
        }
        for (let qi = 0; qi < queue.length; qi++) {
            const u = queue[qi];
            order.push(u);
            for (const v of adj[u]) {
                if (--indeg[v] === 0) queue.push(v);
            }
        }
        return order.length === count ? order : null;
    };

    const groupAdj = Array.from({ length: groupCount }, () => new Set());
    const groupIndegSets = groupAdj; // build with sets to dedupe edges
    const itemAdj = Array.from({ length: n }, () => []);
    const itemIndeg = new Array(n).fill(0);
    const groupIndeg = new Array(groupCount).fill(0);

    for (let i = 0; i < n; i++) {
        for (const b of beforeItems[i]) {
            if (group[b] === group[i]) {
                itemAdj[b].push(i);
                itemIndeg[i]++;
            } else if (!groupAdj[group[b]].has(group[i])) {
                groupAdj[group[b]].add(group[i]);
                groupIndeg[group[i]]++;
            }
        }
    }

    const groupOrder = topo(groupCount, groupAdj.map(s => [...s]), groupIndeg);
    if (groupOrder === null) return [];

    // item topo restricted per group: run global item topo, then bucket
    const itemOrder = topo(n, itemAdj, itemIndeg);
    if (itemOrder === null) return [];

    const byGroup = new Map();
    for (const item of itemOrder) {
        const g = group[item];
        if (!byGroup.has(g)) byGroup.set(g, []);
        byGroup.get(g).push(item);
    }

    const out = [];
    for (const g of groupOrder) {
        const items = byGroup.get(g);
        if (items) out.push(...items);
    }
    return out;
};
