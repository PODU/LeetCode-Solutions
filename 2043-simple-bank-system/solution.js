var Bank = function(balance) {
    this.b = balance;
    this.n = balance.length;
};

Bank.prototype._valid = function(acc) {
    return acc >= 1 && acc <= this.n;
};

/**
 * @param {number} account1
 * @param {number} account2
 * @param {number} money
 * @return {boolean}
 */
Bank.prototype.transfer = function(account1, account2, money) {
    if (!this._valid(account1) || !this._valid(account2) || this.b[account1 - 1] < money) return false;
    this.b[account1 - 1] -= money;
    this.b[account2 - 1] += money;
    return true;
};

/**
 * @param {number} account
 * @param {number} money
 * @return {boolean}
 */
Bank.prototype.deposit = function(account, money) {
    if (!this._valid(account)) return false;
    this.b[account - 1] += money;
    return true;
};

/**
 * @param {number} account
 * @param {number} money
 * @return {boolean}
 */
Bank.prototype.withdraw = function(account, money) {
    if (!this._valid(account) || this.b[account - 1] < money) return false;
    this.b[account - 1] -= money;
    return true;
};
