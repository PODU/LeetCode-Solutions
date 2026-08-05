/**
 * @param {string[]} transactions
 * @return {string[]}
 */
var invalidTransactions = function(transactions) {
    const parsed = transactions.map(t => {
        const [name, time, amount, city] = t.split(',');
        return { name, time: Number(time), amount: Number(amount), city };
    });

    const byName = new Map();
    parsed.forEach((p, i) => {
        if (!byName.has(p.name)) byName.set(p.name, []);
        byName.get(p.name).push(i);
    });

    const invalid = new Set();
    parsed.forEach((p, i) => {
        if (p.amount > 1000) invalid.add(i);
        for (const j of byName.get(p.name)) {
            if (j !== i && parsed[j].city !== p.city &&
                Math.abs(parsed[j].time - p.time) <= 60) {
                invalid.add(i);
                break;
            }
        }
    });

    return [...invalid].map(i => transactions[i]);
};
