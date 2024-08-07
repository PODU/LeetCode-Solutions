/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
// we want the k smallest positive integers not present in nums. Sort the
var minimalKSum = function(nums, k) {
    const uniq = [...new Set(nums)].sort((a, b) => a - b);
    let ans = 0n, remaining = k, prev = 0;
    const takeBlock = (start, count) => {
        // sum of start, start+1, ..., start+count-1
        const a = BigInt(start), c = BigInt(count);
        return c * a + (c * (c - 1n)) / 2n;
    };
    for (const v of uniq) {
        if (remaining === 0) break;
        const free = v - prev - 1;
        if (free > 0) {
            const take = Math.min(free, remaining);
            ans += takeBlock(prev + 1, take);
            remaining -= take;
        }
        prev = v;
    }
    if (remaining > 0) ans += takeBlock(prev + 1, remaining);
    return Number(ans);
};
