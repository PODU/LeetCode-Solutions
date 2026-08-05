/**
 * @param {string[][]} favoriteCompanies
 * @return {number[]}
 */
var peopleIndexes = function(favoriteCompanies) {
    const n = favoriteCompanies.length;
    const sets = favoriteCompanies.map(list => new Set(list));

    const out = [];
    for (let i = 0; i < n; i++) {
        let subset = false;
        for (let j = 0; j < n && !subset; j++) {
            if (i === j || sets[j].size <= sets[i].size) continue;
            subset = [...sets[i]].every(c => sets[j].has(c));
        }
        if (!subset) out.push(i);
    }
    return out;
};
