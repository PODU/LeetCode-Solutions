/**
 * @param {number} n
 * @param {number[][]} languages
 * @param {number[][]} friendships
 * @return {number}
 */
// A friendship needs help only if the two users share no common
var minimumTeachings = function(n, languages, friendships) {
    const m = languages.length;
    const known = languages.map((ls) => new Set(ls));
    const needy = new Set();
    for (const [u, v] of friendships) {
        const a = known[u - 1], b = known[v - 1];
        let share = false;
        for (const l of a) if (b.has(l)) { share = true; break; }
        if (!share) { needy.add(u - 1); needy.add(v - 1); }
    }
    if (needy.size === 0) return 0;
    let best = Infinity;
    for (let lang = 1; lang <= n; lang++) {
        let teach = 0;
        for (const u of needy) if (!known[u].has(lang)) teach++;
        best = Math.min(best, teach);
    }
    return best;
};
