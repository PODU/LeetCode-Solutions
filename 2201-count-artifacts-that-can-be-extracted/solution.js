/**
 * @param {number} n
 * @param {number[][]} artifacts
 * @param {number[][]} dig
 * @return {number}
 */
// store dug cells in a Set keyed by r*n+c. An artifact is extractable
var digArtifacts = function(n, artifacts, dig) {
    const dug = new Set();
    for (const [r, c] of dig) dug.add(r * n + c);
    let count = 0;
    for (const [r1, c1, r2, c2] of artifacts) {
        let ok = true;
        for (let r = r1; r <= r2 && ok; r++)
            for (let c = c1; c <= c2; c++)
                if (!dug.has(r * n + c)) { ok = false; break; }
        if (ok) count++;
    }
    return count;
};
