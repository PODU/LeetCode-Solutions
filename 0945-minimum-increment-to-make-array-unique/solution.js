/**
 * @param {number[]} nums
 * @return {number}
 */
var minIncrementForUnique = function(nums) {
    nums.sort((a, b) => a - b);
    let moves = 0;
    let next = 0;
    for (const v of nums) {
        if (v < next) {
            moves += next - v;
            next++;
        } else {
            next = v + 1;
        }
    }
    return moves;
};
