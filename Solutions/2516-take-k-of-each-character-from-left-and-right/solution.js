/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var takeCharacters = function(s, k) {
    const n = s.length;
    const total = [0, 0, 0];
    for (let i = 0; i < n; i++) total[s.charCodeAt(i) - 97]++;
    if (total[0] < k || total[1] < k || total[2] < k) return -1;
    const cap = [total[0] - k, total[1] - k, total[2] - k];
    const win = [0, 0, 0];
    let left = 0, longest = 0;
    for (let right = 0; right < n; right++) {
        win[s.charCodeAt(right) - 97]++;
        while (win[0] > cap[0] || win[1] > cap[1] || win[2] > cap[2]) {
            win[s.charCodeAt(left) - 97]--;
            left++;
        }
        longest = Math.max(longest, right - left + 1);
    }
    return n - longest;
};
