/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
// nums[i]*nums[j] is divisible by k iff gcd(nums[i],k)*gcd(nums[j],k)
var countPairs = function(nums, k) {
    const gcd = (a, b) => { while (b) { [a, b] = [b, a % b]; } return a; };
    const seen = new Map(); // gcd value -> count
    let ans = 0;
    for (const x of nums) {
        const ga = gcd(x, k);
        for (const [gb, c] of seen) {
            if ((ga * gb) % k === 0) ans += c;
        }
        seen.set(ga, (seen.get(ga) || 0) + 1);
    }
    return ans;
};
