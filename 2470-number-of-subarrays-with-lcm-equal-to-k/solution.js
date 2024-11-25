/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subarrayLCM = function(nums, k) {
    const gcd = (a, b) => { while (b) { [a, b] = [b, a % b]; } return a; };
    let count = 0;
    for (let i = 0; i < nums.length; i++) {
        let lcm = 1;
        for (let j = i; j < nums.length; j++) {
            lcm = lcm / gcd(lcm, nums[j]) * nums[j];
            if (lcm > k) break; // LCM only grows; can't reach k
            if (lcm === k) count++;
        }
    }
    return count;
};
