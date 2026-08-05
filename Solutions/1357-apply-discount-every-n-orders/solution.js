/**
 * @param {number} n
 * @param {number} discount
 * @param {number[]} products
 * @param {number[]} prices
 */
// product -> price map; counter modulo n
var Cashier = function(n, discount, products, prices) {
    this.n = n;
    this.discount = discount;
    this.count = 0;
    this.price = new Map();
    products.forEach((p, i) => this.price.set(p, prices[i]));
};

/**
 * @param {number[]} product
 * @param {number[]} amount
 * @return {number}
 */
Cashier.prototype.getBill = function(product, amount) {
    let total = 0;
    for (let i = 0; i < product.length; i++) {
        total += this.price.get(product[i]) * amount[i];
    }
    this.count++;
    if (this.count % this.n === 0) {
        total -= total * this.discount / 100;
    }
    return total;
};
