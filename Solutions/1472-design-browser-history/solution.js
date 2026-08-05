/**
 * @param {string} homepage
 */
// array as the history tape with a cursor and a logical length;
var BrowserHistory = function(homepage) {
    this.hist = [homepage];
    this.cur = 0;
    this.len = 1;
};

/**
 * @param {string} url
 * @return {void}
 */
BrowserHistory.prototype.visit = function(url) {
    this.hist[++this.cur] = url;
    this.len = this.cur + 1;
};

/**
 * @param {number} steps
 * @return {string}
 */
BrowserHistory.prototype.back = function(steps) {
    this.cur = Math.max(0, this.cur - steps);
    return this.hist[this.cur];
};

/**
 * @param {number} steps
 * @return {string}
 */
BrowserHistory.prototype.forward = function(steps) {
    this.cur = Math.min(this.len - 1, this.cur + steps);
    return this.hist[this.cur];
};
