/**
 * @param {number} n
 * @param {number} time
 * @return {number}
 */
// the pillow traverses n-1 steps to reach an end, then reverses. After `time` seconds it
var passThePillow = function(n, time) {
    const rounds = Math.floor(time / (n - 1));
    const pos = time % (n - 1);
    return rounds % 2 === 0 ? 1 + pos : n - pos;
};
