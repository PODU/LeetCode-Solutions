/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
// for each starting index, extend the subarray while maintaining a running gcd. The
var subarrayGCD = function(nums, k) {
    const gcd = (a, b) => { while (b) { [a, b] = [b, a % b]; } return a; };
    let count = 0;
    for (let i = 0; i < nums.length; i++) {
        let g = 0;
        for (let j = i; j < nums.length; j++) {
            g = gcd(g, nums[j]);
            if (g === k) count++;
            else if (g < k) break; // gcd only shrinks; can't reach k anymore
        }
    }
    return count;
};
