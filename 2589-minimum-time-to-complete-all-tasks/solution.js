/**
 * @param {number[][]} tasks
 * @return {number}
 */
var findMinimumTime = function(tasks) {
    tasks.sort((a, b) => a[1] - b[1]);
    const on = new Uint8Array(2001);
    let total = 0;
    for (const [start, end, duration] of tasks) {
        let have = 0;
        for (let t = start; t <= end; t++) if (on[t]) have++;
        let need = duration - have;
        for (let t = end; t >= start && need > 0; t--) {
            if (!on[t]) { on[t] = 1; total++; need--; }
        }
    }
    return total;
};
