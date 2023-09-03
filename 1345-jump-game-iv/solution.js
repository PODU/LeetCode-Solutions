/**
 * @param {number[]} arr
 * @return {number}
 */
// BFS; group indices by value and clear each group after first
var minJumps = function(arr) {
    const n = arr.length;
    if (n === 1) return 0;

    const groups = new Map();
    for (let i = 0; i < n; i++) {
        if (!groups.has(arr[i])) groups.set(arr[i], []);
        groups.get(arr[i]).push(i);
    }

    const seen = new Uint8Array(n);
    seen[0] = 1;
    let frontier = [0];
    let steps = 0;

    while (frontier.length > 0) {
        const next = [];
        steps++;
        for (const i of frontier) {
            const candidates = groups.get(arr[i]) || [];
            candidates.push(i + 1, i - 1);
            for (const j of candidates) {
                if (j < 0 || j >= n || seen[j]) continue;
                if (j === n - 1) return steps;
                seen[j] = 1;
                next.push(j);
            }
            groups.delete(arr[i]); // teleport group exhausted
        }
        frontier = next;
    }
    return -1;
};
