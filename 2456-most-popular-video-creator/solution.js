/**
 * @param {string[]} creators
 * @param {string[]} ids
 * @param {number[]} views
 * @return {string[][]}
 */
// aggregate per creator: total popularity (sum of views) and their best video (highest
var mostPopularCreator = function(creators, ids, views) {
    const pop = new Map(); // creator -> total views
    const bestId = new Map(); // creator -> best id
    const bestView = new Map(); // creator -> best view count
    for (let i = 0; i < creators.length; i++) {
        const c = creators[i], id = ids[i], v = views[i];
        pop.set(c, (pop.get(c) || 0) + v);
        if (!bestView.has(c) || v > bestView.get(c) || (v === bestView.get(c) && id < bestId.get(c))) {
            bestView.set(c, v);
            bestId.set(c, id);
        }
    }
    let maxPop = -1;
    for (const p of pop.values()) if (p > maxPop) maxPop = p;
    const res = [];
    for (const [c, p] of pop) if (p === maxPop) res.push([c, bestId.get(c)]);
    return res;
};
