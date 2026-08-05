/**
 * @param {number[]} tasks
 * @return {number}
 */
var minimumRounds = function(tasks) {
    const cnt = new Map();
    for (const t of tasks) cnt.set(t, (cnt.get(t) || 0) + 1);
    let rounds = 0;
    for (const c of cnt.values()) {
        if (c === 1) return -1;
        rounds += Math.floor((c + 2) / 3);
    }
    return rounds;
};
