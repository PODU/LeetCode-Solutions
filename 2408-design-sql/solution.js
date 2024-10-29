// store each table as a map from auto-increment id to its row plus the column count
var SQL = function(names, columns) {
    this.tables = new Map();
    for (let i = 0; i < names.length; i++) {
        this.tables.set(names[i], { cols: columns[i], next: 1, rows: new Map() });
    }
};
/**
 * @param {string} name
 * @param {string[]} row
 * @return {boolean}
 */
SQL.prototype.ins = function(name, row) {
    const t = this.tables.get(name);
    if (!t || row.length !== t.cols) return false;
    t.rows.set(t.next, row);
    t.next++;
    return true;
};
/**
 * @param {string} name
 * @param {number} rowId
 * @return {void}
 */
SQL.prototype.rmv = function(name, rowId) {
    const t = this.tables.get(name);
    if (t) t.rows.delete(rowId);
};
/**
 * @param {string} name
 * @param {number} rowId
 * @param {number} columnId
 * @return {string}
 */
SQL.prototype.sel = function(name, rowId, columnId) {
    const t = this.tables.get(name);
    if (!t) return '<null>';
    const row = t.rows.get(rowId);
    return row && columnId >= 1 && columnId <= t.cols ? row[columnId - 1] : '<null>';
};
/**
 * @param {string} name
 * @return {string[]}
 */
SQL.prototype.exp = function(name) {
    const t = this.tables.get(name);
    if (!t) return [];
    const lines = [];
    for (const [id, row] of t.rows) lines.push([id, ...row].join(','));
    return lines;
};
