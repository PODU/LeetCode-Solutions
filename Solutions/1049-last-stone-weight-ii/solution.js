/**
 * @param {number[]} stones
 * @return {number}
 */
// subset-sum DP — find the largest achievable sum <= total/2;
var lastStoneWeightII = function(stones) {
    const total = stones.reduce((a, b) => a + b, 0);
    const half = total >> 1;
    const reachable = new Uint8Array(half + 1);
    reachable[0] = 1;

    for (const s of stones) {
        for (let v = half; v >= s; v--) {
            if (reachable[v - s]) reachable[v] = 1;
        }
    }
    for (let v = half; v >= 0; v--) {
        if (reachable[v]) return total - 2 * v;
    }
    return total;
};
