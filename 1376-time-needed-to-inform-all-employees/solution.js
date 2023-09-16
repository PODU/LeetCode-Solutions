/**
 * @param {number} n
 * @param {number} headID
 * @param {number[]} manager
 * @param {number[]} informTime
 * @return {number}
 */
var numOfMinutes = function(n, headID, manager, informTime) {
    const children = Array.from({ length: n }, () => []);
    for (let i = 0; i < n; i++) {
        if (manager[i] !== -1) children[manager[i]].push(i);
    }

    let maxTime = 0;
    const queue = [[headID, 0]];
    for (let qi = 0; qi < queue.length; qi++) {
        const [id, time] = queue[qi];
        maxTime = Math.max(maxTime, time);
        for (const child of children[id]) {
            queue.push([child, time + informTime[id]]);
        }
    }
    return maxTime;
};
