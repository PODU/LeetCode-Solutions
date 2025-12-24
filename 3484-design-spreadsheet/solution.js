// store set cells in a map keyed by "col,row"; unset cells read as 0. getValue parses "=X+Y", where
// each operand is either a cell reference (starts with a letter) or a non-negative integer
/**
 * @param {number} rows
 */
var Spreadsheet = function (rows) {
  this.cells = new Map();
};
/**
 * @param {string} cell
 * @param {number} value
 * @return {void}
 */
Spreadsheet.prototype.setCell = function (cell, value) {
  this.cells.set(cell, value);
};
/**
 * @param {string} cell
 * @return {void}
 */
Spreadsheet.prototype.resetCell = function (cell) {
  this.cells.set(cell, 0);
};
/**
 * @param {string} formula
 * @return {number}
 */
Spreadsheet.prototype.getValue = function (formula) {
  const parts = formula.slice(1).split('+');
  const val = (op) => {
    const ch = op.charCodeAt(0);
    if (ch >= 65 && ch <= 90) return this.cells.get(op) || 0; // cell reference
    return parseInt(op, 10);
  };
  return val(parts[0]) + val(parts[1]);
};
