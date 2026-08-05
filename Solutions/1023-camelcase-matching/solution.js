/**
 * @param {string[]} queries
 * @param {string} pattern
 * @return {boolean[]}
 */
var camelMatch = function(queries, pattern) {
    const matches = (q) => {
        let p = 0;
        for (let i = 0; i < q.length; i++) {
            if (p < pattern.length && q[i] === pattern[p]) {
                p++;
            } else if (q[i] >= 'A' && q[i] <= 'Z') {
                return false;
            }
        }
        return p === pattern.length;
    };
    return queries.map(matches);
};
