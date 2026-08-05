/**
 * @param {number[]} fruits
 * @return {number}
 */
// sliding window with a count map; shrink from the left when a third
var totalFruit = function(fruits) {
    const counts = new Map();
    let left = 0;
    let best = 0;

    for (let right = 0; right < fruits.length; right++) {
        counts.set(fruits[right], (counts.get(fruits[right]) || 0) + 1);
        while (counts.size > 2) {
            const f = fruits[left];
            const c = counts.get(f) - 1;
            if (c === 0) counts.delete(f); else counts.set(f, c);
            left++;
        }
        best = Math.max(best, right - left + 1);
    }
    return best;
};
