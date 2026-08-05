/**
 * @param {number[]} nums
 * @return {number}
 */
// trial division to sqrt counting divisor pairs; early exit past
var sumFourDivisors = function(nums) {
    let total = 0;
    for (const v of nums) {
        let count = 0;
        let sum = 0;
        for (let d = 1; d * d <= v && count <= 4; d++) {
            if (v % d === 0) {
                count++;
                sum += d;
                const other = v / d;
                if (other !== d) {
                    count++;
                    sum += other;
                }
            }
        }
        if (count === 4) total += sum;
    }
    return total;
};
