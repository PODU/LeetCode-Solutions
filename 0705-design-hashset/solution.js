var MyHashSet = function () {
  this.nbuckets = 769;
  this.buckets = new Array(this.nbuckets);
  for (var i = 0; i < this.nbuckets; i++) this.buckets[i] = [];
};

/**
 * @param {number} key
 * @return {void}
 */
MyHashSet.prototype.add = function (key) {
  var bucket = this.buckets[key % this.nbuckets];
  for (var i = 0; i < bucket.length; i++) {
    if (bucket[i] === key) return;
  }
  bucket.push(key);
};

/**
 * @param {number} key
 * @return {void}
 */
MyHashSet.prototype.remove = function (key) {
  var bucket = this.buckets[key % this.nbuckets];
  for (var i = 0; i < bucket.length; i++) {
    if (bucket[i] === key) {
      bucket.splice(i, 1);
      return;
    }
  }
};

/**
 * @param {number} key
 * @return {boolean}
 */
MyHashSet.prototype.contains = function (key) {
  var bucket = this.buckets[key % this.nbuckets];
  for (var i = 0; i < bucket.length; i++) {
    if (bucket[i] === key) return true;
  }
  return false;
};

