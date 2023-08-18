/**
 * @param {string[][]} watchedVideos
 * @param {number[][]} friends
 * @param {number} id
 * @param {number} level
 * @return {string[]}
 */
// BFS `level` layers from id; count videos of that layer; sort by
var watchedVideosByFriends = function(watchedVideos, friends, id, level) {
    const seen = new Uint8Array(friends.length);
    seen[id] = 1;
    let frontier = [id];
    for (let hop = 0; hop < level; hop++) {
        const next = [];
        for (const person of frontier) {
            for (const friend of friends[person]) {
                if (!seen[friend]) {
                    seen[friend] = 1;
                    next.push(friend);
                }
            }
        }
        frontier = next;
    }

    const counts = new Map();
    for (const person of frontier) {
        for (const video of watchedVideos[person]) {
            counts.set(video, (counts.get(video) || 0) + 1);
        }
    }
    return [...counts.keys()].sort((a, b) =>
        counts.get(a) - counts.get(b) || (a < b ? -1 : 1));
};
