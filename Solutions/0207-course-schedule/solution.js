/**
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @return {boolean}
 */
var canFinish = function(numCourses, prerequisites) {
    const adj = Array.from({ length: numCourses }, () => []);
    const inDegree = new Array(numCourses).fill(0);

    for (const [course, pre] of prerequisites) {
        adj[pre].push(course);
        inDegree[course]++;
    }

    const queue = [];
    for (let i = 0; i < numCourses; i++) {
        if (inDegree[i] === 0) queue.push(i);
    }

    let processed = 0;
    for (let head = 0; head < queue.length; head++) {
        const node = queue[head];
        processed++;
        for (const next of adj[node]) {
            if (--inDegree[next] === 0) queue.push(next);
        }
    }

    return processed === numCourses;
};
