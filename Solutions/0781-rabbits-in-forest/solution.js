/**
 * @param {number[]} answers
 * @return {number}
 */
// A rabbit answering `a` belongs to a color group of size (a+1)
var numRabbits = function(answers) {
    const counts = new Map();
    for (const a of answers) {
        counts.set(a, (counts.get(a) || 0) + 1);
    }

    let total = 0;
    for (const [a, c] of counts) {
        const groupSize = a + 1;
        const groups = Math.ceil(c / groupSize);
        total += groups * groupSize;
    }
    return total;
};
