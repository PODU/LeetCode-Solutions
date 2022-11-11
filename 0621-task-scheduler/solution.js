/**
 * @param {character[]} tasks
 * @param {number} n
 * @return {number}
 */
var leastInterval = function(tasks, n) {
    const freq = new Map();
    let maxFreq = 0;

    for (const task of tasks) {
        const f = (freq.get(task) || 0) + 1;
        freq.set(task, f);
        if (f > maxFreq) maxFreq = f;
    }

    let countMax = 0;
    for (const f of freq.values()) {
        if (f === maxFreq) countMax++;
    }

    return Math.max(tasks.length, (maxFreq - 1) * (n + 1) + countMax);
};
