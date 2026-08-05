/**
 * @param {number} n
 * @param {number[][]} logs
 * @return {number}
 */
// each task's duration is its leaveTime minus the previous leaveTime (0 for the
var hardestWorker = function(n, logs) {
    let prev = 0, best = 0, bestId = 0;
    for (const [id, leave] of logs) {
        const dur = leave - prev;
        if (dur > best || (dur === best && id < bestId)) { best = dur; bestId = id; }
        prev = leave;
    }
    return bestId;
};
