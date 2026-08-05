// back the queue with an array. Middle operations use splice at
var FrontMiddleBackQueue = function() {
    this.q = [];
};

/** @param {number} val @return {void} */
FrontMiddleBackQueue.prototype.pushFront = function(val) {
    this.q.unshift(val);
};

/** @param {number} val @return {void} */
FrontMiddleBackQueue.prototype.pushMiddle = function(val) {
    this.q.splice(Math.floor(this.q.length / 2), 0, val);
};

/** @param {number} val @return {void} */
FrontMiddleBackQueue.prototype.pushBack = function(val) {
    this.q.push(val);
};

/** @return {number} */
FrontMiddleBackQueue.prototype.popFront = function() {
    return this.q.length ? this.q.shift() : -1;
};

/** @return {number} */
FrontMiddleBackQueue.prototype.popMiddle = function() {
    if (!this.q.length) return -1;
    return this.q.splice(Math.floor((this.q.length - 1) / 2), 1)[0];
};

/** @return {number} */
FrontMiddleBackQueue.prototype.popBack = function() {
    return this.q.length ? this.q.pop() : -1;
};
