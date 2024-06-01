/**
 * @param {string} answerKey
 * @param {number} k
 * @return {number}
 */
var maxConsecutiveAnswers = function(answerKey, k) {
    const longest = (ch) => {
        let left = 0, bad = 0, best = 0;
        for (let r = 0; r < answerKey.length; r++) {
            if (answerKey[r] !== ch) bad++;
            while (bad > k) { if (answerKey[left] !== ch) bad--; left++; }
            best = Math.max(best, r - left + 1);
        }
        return best;
    };
    return Math.max(longest('T'), longest('F'));
};
