/**
 * @param {number[][]} logs
 * @param {number} k
 * @return {number[]}
 */
var findingUsersActiveMinutes = function(logs, k) {
    const users = new Map();
    for (const [id, time] of logs) {
        let set = users.get(id);
        if (!set) { set = new Set(); users.set(id, set); }
        set.add(time);
    }
    const answer = new Array(k).fill(0);
    for (const set of users.values()) {
        const uam = set.size;
        if (uam <= k) answer[uam - 1]++;
    }
    return answer;
};
