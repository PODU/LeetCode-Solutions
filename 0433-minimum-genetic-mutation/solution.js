/**
 * @param {string} startGene
 * @param {string} endGene
 * @param {string[]} bank
 * @return {number}
 */
var minMutation = function(startGene, endGene, bank) {
    const bankSet = new Set(bank);
    if (!bankSet.has(endGene)) return -1;

    const choices = ['A', 'C', 'G', 'T'];
    const visited = new Set([startGene]);
    let queue = [startGene];
    let steps = 0;

    while (queue.length) {
        const next = [];
        for (const gene of queue) {
            if (gene === endGene) return steps;
            for (let i = 0; i < gene.length; i++) {
                for (const c of choices) {
                    if (c === gene[i]) continue;
                    const mutated = gene.slice(0, i) + c + gene.slice(i + 1);
                    if (bankSet.has(mutated) && !visited.has(mutated)) {
                        visited.add(mutated);
                        next.push(mutated);
                    }
                }
            }
        }
        queue = next;
        steps++;
    }
    return -1;
};
