/**
 * @param {string} s1
 * @param {string} s2
 * @return {number}
 */
// BFS over strings. From the current string, find the first index i
var kSimilarity = function(s1, s2) {
    if (s1 === s2) return 0;
    const n = s1.length;
    const visited = new Set([s1]);
    let queue = [s1];
    let steps = 0;

    while (queue.length > 0) {
        const next = [];
        for (const cur of queue) {
            if (cur === s2) return steps;

            let i = 0;
            while (cur[i] === s2[i]) i++;

            // perfect swap: fixes both i and j in one move
            let perfect = -1;
            const cands = [];
            for (let j = i + 1; j < n; j++) {
                if (cur[j] === s2[i] && cur[j] !== s2[j]) {
                    if (cur[i] === s2[j]) { perfect = j; break; }
                    cands.push(j);
                }
            }

            const useCands = perfect !== -1 ? [perfect] : cands;
            for (const j of useCands) {
                const arr = cur.split('');
                const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
                const nxt = arr.join('');
                if (!visited.has(nxt)) {
                    visited.add(nxt);
                    next.push(nxt);
                }
            }
        }
        queue = next;
        steps++;
    }
    return -1; // unreachable: anagrams are always convertible
};
