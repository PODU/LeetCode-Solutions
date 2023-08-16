/**
 * @param {number[]} arr
 * @param {number} start
 * @return {boolean}
 */
var canReach = function(arr, start) {
    const n = arr.length;
    const seen = new Uint8Array(n);
    const queue = [start];
    seen[start] = 1;

    for (let qi = 0; qi < queue.length; qi++) {
        const i = queue[qi];
        if (arr[i] === 0) return true;
        for (const next of [i + arr[i], i - arr[i]]) {
            if (next >= 0 && next < n && !seen[next]) {
                seen[next] = 1;
                queue.push(next);
            }
        }
    }
    return false;
};
