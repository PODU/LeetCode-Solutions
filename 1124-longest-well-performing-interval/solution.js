/**
 * @param {number[]} hours
 * @return {number}
 */
// map days to +1/-1 and take prefix scores. If score > 0 the whole
var longestWPI = function(hours) {
    const firstAt = new Map(); // score -> earliest index
    let score = 0;
    let best = 0;

    for (let i = 0; i < hours.length; i++) {
        score += hours[i] > 8 ? 1 : -1;
        if (score > 0) {
            best = i + 1;
        } else if (firstAt.has(score - 1)) {
            best = Math.max(best, i - firstAt.get(score - 1));
        }
        if (!firstAt.has(score)) firstAt.set(score, i);
    }
    return best;
};
