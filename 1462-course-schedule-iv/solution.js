/**
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @param {number[][]} queries
 * @return {boolean[]}
 */
var checkIfPrerequisite = function(numCourses, prerequisites, queries) {
    const n = numCourses;
    const reach = Array.from({ length: n }, () => new Uint8Array(n));
    for (const [a, b] of prerequisites) reach[a][b] = 1;
    for (let k = 0; k < n; k++) {
        for (let i = 0; i < n; i++) {
            if (!reach[i][k]) continue;
            const rk = reach[k], ri = reach[i];
            for (let j = 0; j < n; j++) if (rk[j]) ri[j] = 1;
        }
    }
    return queries.map(([a, b]) => reach[a][b] === 1);
};
