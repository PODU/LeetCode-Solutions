/**
 * @return {boolean}
 */

/**
 * @param {Iterator} iterator
 */
var PeekingIterator = function(iterator) {
    this.iterator = iterator;
    this.hasCached = iterator.hasNext();
    this.cached = this.hasCached ? iterator.next() : undefined;
};

/**
 * @return {number}
 */
PeekingIterator.prototype.peek = function() {
    return this.cached;
};

/**
 * @return {number}
 */
PeekingIterator.prototype.next = function() {
    var value = this.cached;
    this.hasCached = this.iterator.hasNext();
    this.cached = this.hasCached ? this.iterator.next() : undefined;
    return value;
};

/**
 * @return {boolean}
 */
PeekingIterator.prototype.hasNext = function() {
    return this.hasCached;
};

