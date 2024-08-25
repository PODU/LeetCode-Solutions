// keep a count per denomination [20,50,100,200,500]. deposit adds counts
var ATM = function() {
    this.denom = [20, 50, 100, 200, 500];
    this.count = [0, 0, 0, 0, 0];
};
/**
 * @param {number[]} banknotesCount
 * @return {void}
 */
ATM.prototype.deposit = function(banknotesCount) {
    for (let i = 0; i < 5; i++) this.count[i] += banknotesCount[i];
};
/**
 * @param {number} amount
 * @return {number[]}
 */
ATM.prototype.withdraw = function(amount) {
    const take = [0, 0, 0, 0, 0];
    for (let i = 4; i >= 0; i--) {
        const use = Math.min(this.count[i], Math.floor(amount / this.denom[i]));
        take[i] = use;
        amount -= use * this.denom[i];
    }
    if (amount !== 0) return [-1];
    for (let i = 0; i < 5; i++) this.count[i] -= take[i];
    return take;
};
