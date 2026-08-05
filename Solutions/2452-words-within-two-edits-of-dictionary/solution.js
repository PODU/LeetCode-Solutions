/**
 * @param {string[]} queries
 * @param {string[]} dictionary
 * @return {string[]}
 */
var twoEditWords = function(queries, dictionary) {
    const res = [];
    for (const q of queries) {
        for (const w of dictionary) {
            let diff = 0;
            for (let i = 0; i < q.length && diff <= 2; i++) if (q[i] !== w[i]) diff++;
            if (diff <= 2) { res.push(q); break; }
        }
    }
    return res;
};
