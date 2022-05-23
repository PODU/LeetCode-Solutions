var MinStack = function() {
  /** @type {Array<[number, number]>} */
  this.stack = [];
};

/**
 * @param {number} val
 * @return {void}
 */
MinStack.prototype.push = function(val) {
  const min = this.stack.length === 0
    ? val
    : Math.min(val, this.stack[this.stack.length - 1][1]);
  this.stack.push([val, min]);
};

/**
 * @return {void}
 */
MinStack.prototype.pop = function() {
  this.stack.pop();
};

/**
 * @return {number}
 */
MinStack.prototype.top = function() {
  return this.stack[this.stack.length - 1][0];
};

/**
 * @return {number}
 */
MinStack.prototype.getMin = function() {
  return this.stack[this.stack.length - 1][1];
};
