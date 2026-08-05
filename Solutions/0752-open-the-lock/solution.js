/**
 * @param {string[]} deadends
 * @param {string} target
 * @return {number}
 */
var openLock = function(deadends, target) {
    const dead = new Set(deadends);
    if (dead.has("0000")) return -1;
    if (target === "0000") return 0;

    const visited = new Set(["0000"]);
    let queue = ["0000"];
    let turns = 0;

    while (queue.length) {
        const next = [];
        for (const state of queue) {
            if (state === target) return turns;
            for (let i = 0; i < 4; i++) {
                const d = state.charCodeAt(i) - 48;
                for (const delta of [1, 9]) { // +1 or -1 (mod 10)
                    const nd = (d + delta) % 10;
                    const neighbour = state.slice(0, i) + nd + state.slice(i + 1);
                    if (!visited.has(neighbour) && !dead.has(neighbour)) {
                        visited.add(neighbour);
                        next.push(neighbour);
                    }
                }
            }
        }
        turns++;
        queue = next;
    }

    return -1;
};
