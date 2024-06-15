/**
 * @param {number[]} nums
 * @param {number} start
 * @param {number} goal
 * @return {number}
 */
var minimumOperations = function(nums, start, goal) {
    const seen = new Uint8Array(1001);
    seen[start] = 1;
    const q = [[start, 0]];
    for (let h = 0; h < q.length; h++) {
        const [x, d] = q[h];
        for (const nn of nums) {
            for (const nx of [x + nn, x - nn, x ^ nn]) {
                if (nx === goal) return d + 1;
                if (nx >= 0 && nx <= 1000 && !seen[nx]) { seen[nx] = 1; q.push([nx, d + 1]); }
            }
        }
    }
    return -1;
};
