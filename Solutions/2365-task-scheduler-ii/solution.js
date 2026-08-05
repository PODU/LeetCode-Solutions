/**
 * @param {number[]} tasks
 * @param {number} space
 * @return {number}
 */
var taskSchedulerII = function(tasks, space) {
    const last = new Map();
    let day = 0;
    for (const t of tasks) {
        day = Math.max(day + 1, (last.get(t) || -Infinity) + space + 1);
        last.set(t, day);
    }
    return day;
};
