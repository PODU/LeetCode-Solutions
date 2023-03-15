var StockSpanner = function() {
    this.stack = []; // [price, span]
};

/**
 * @param {number} price
 * @return {number}
 */
StockSpanner.prototype.next = function(price) {
    let span = 1;
    const st = this.stack;
    while (st.length > 0 && st[st.length - 1][0] <= price) {
        span += st.pop()[1];
    }
    st.push([price, span]);
    return span;
};
