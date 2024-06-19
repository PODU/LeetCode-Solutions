/**
 * @param {number[]} tasks
 * @param {number[]} workers
 * @param {number} pills
 * @param {number} strength
 * @return {number}
 */
var maxTaskAssign = function(tasks, workers, pills, strength) {
    tasks.sort((a, b) => a - b);
    workers.sort((a, b) => a - b);
    const n = tasks.length, m = workers.length;

    const check = (k) => {
        let p = pills, ti = 0;
        const dq = []; let head = 0; // deque via array + head pointer
        for (let wi = m - k; wi < m; wi++) {
            const w = workers[wi];
            while (ti < k && tasks[ti] <= w + strength) dq.push(tasks[ti++]);
            if (head >= dq.length) return false;
            if (dq[head] <= w) head++; // no pill needed, take easiest
            else {
                if (p === 0) return false;
                p--; dq.pop(); // pill: take hardest reachable
            }
        }
        return true;
    };

    let lo = 0, hi = Math.min(n, m), ans = 0;
    while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (check(mid)) { ans = mid; lo = mid + 1; }
        else hi = mid - 1;
    }
    return ans;
};
