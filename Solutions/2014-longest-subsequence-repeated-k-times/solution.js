/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
// only letters occurring at least k times can appear in the answer, and
var longestSubsequenceRepeatedK = function(s, k) {
    const n = s.length;
    const freq = new Array(26).fill(0);
    for (let i = 0; i < n; i++) freq[s.charCodeAt(i) - 97]++;
    const usable = [];
    for (let i = 0; i < 26; i++) if (freq[i] >= k) usable.push(String.fromCharCode(97 + i));

    const isKSub = (seq) => {
        let ti = 0, reps = 0;
        for (let si = 0; si < n; si++) {
            if (s[si] === seq[ti]) {
                ti++;
                if (ti === seq.length) { ti = 0; if (++reps === k) return true; }
            }
        }
        return false;
    };

    let ans = '';
    let queue = [''];
    while (queue.length) {
        const next = [];
        for (const cur of queue) {
            for (const ch of usable) {
                const cand = cur + ch;
                if (isKSub(cand)) {
                    next.push(cand);
                    if (cand.length > ans.length || (cand.length === ans.length && cand > ans)) ans = cand;
                }
            }
        }
        queue = next;
    }
    return ans;
};
