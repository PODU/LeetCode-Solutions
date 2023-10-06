/**
 * @param {string[][]} orders
 * @return {string[][]}
 */
var displayTable = function(orders) {
    const tables = new Map(); // table -> Map(food -> count)
    const foods = new Set();

    for (const [, table, food] of orders) {
        foods.add(food);
        if (!tables.has(table)) tables.set(table, new Map());
        const row = tables.get(table);
        row.set(food, (row.get(food) || 0) + 1);
    }

    const foodList = [...foods].sort();
    const out = [['Table', ...foodList]];
    const tableList = [...tables.keys()].sort((a, b) => Number(a) - Number(b));
    for (const table of tableList) {
        const row = tables.get(table);
        out.push([table, ...foodList.map(f => String(row.get(f) || 0))]);
    }
    return out;
};
