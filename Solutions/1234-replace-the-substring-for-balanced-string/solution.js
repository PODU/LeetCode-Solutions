/**
 * @param {string} s
 * @return {number}
 */
var balancedString = function(s) {
    const n = s.length;
    const target = n / 4;
    const count = { Q: 0, W: 0, E: 0, R: 0 };
    for (const ch of s) count[ch]++;

    const balancedOutside = () =>
        count.Q <= target && count.W <= target &&
        count.E <= target && count.R <= target;

    if (balancedOutside()) return 0;

    let best = n;
    let left = 0;
    for (let right = 0; right < n; right++) {
        count[s[right]]--;
        while (left <= right && balancedOutside()) {
            best = Math.min(best, right - left + 1);
            count[s[left]]++;
            left++;
        }
    }
    return best;
};
