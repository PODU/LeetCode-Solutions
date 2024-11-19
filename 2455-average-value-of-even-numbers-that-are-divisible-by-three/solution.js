/**
 * @param {number[]} nums
 * @return {number}
 */
// A number even and divisible by 3 is divisible by 6. Sum and count those, return the
var averageValue = function(nums) {
    let sum = 0, cnt = 0;
    for (const x of nums) if (x % 6 === 0) { sum += x; cnt++; }
    return cnt === 0 ? 0 : Math.floor(sum / cnt);
};
