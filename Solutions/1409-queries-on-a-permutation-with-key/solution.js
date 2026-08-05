/**
 * @param {number[]} queries
 * @param {number} m
 * @return {number[]}
 */
// direct simulation with indexOf + splice (m <= 1000)
var processQueries = function(queries, m) {
    const perm = Array.from({ length: m }, (_, i) => i + 1);
    return queries.map(q => {
        const pos = perm.indexOf(q);
        perm.splice(pos, 1);
        perm.unshift(q);
        return pos;
    });
};
