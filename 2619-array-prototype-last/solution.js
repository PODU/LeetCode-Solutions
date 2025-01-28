/**
 * @return {null|boolean|number|string|Array|Object}
 */
// add a `last` method to Array.prototype that returns the final element, or -1 when the
Array.prototype.last = function() {
    return this.length ? this[this.length - 1] : -1;
};
