var MyLinkedList = function () {
  this.size = 0;
  this.head = { val: 0, prev: null, next: null }; // sentinel
  this.tail = { val: 0, prev: null, next: null }; // sentinel
  this.head.next = this.tail;
  this.tail.prev = this.head;
};

/**
 * @param {number} index
 * @return {Object}
 */
MyLinkedList.prototype._nodeAt = function (index) {
  var node;
  if (index < this.size - index) {
    node = this.head.next;
    for (var i = 0; i < index; i++) node = node.next;
  } else {
    node = this.tail.prev;
    for (var j = this.size - 1; j > index; j--) node = node.prev;
  }
  return node;
};

/**
 * @param {number} index
 * @return {number}
 */
MyLinkedList.prototype.get = function (index) {
  if (index < 0 || index >= this.size) return -1;
  return this._nodeAt(index).val;
};

/**
 * @param {number} val
 * @return {void}
 */
MyLinkedList.prototype.addAtHead = function (val) {
  this.addAtIndex(0, val);
};

/**
 * @param {number} val
 * @return {void}
 */
MyLinkedList.prototype.addAtTail = function (val) {
  this.addAtIndex(this.size, val);
};

/**
 * @param {number} index
 * @param {number} val
 * @return {void}
 */
MyLinkedList.prototype.addAtIndex = function (index, val) {
  if (index > this.size) return;
  if (index < 0) index = 0;

  var next = index === this.size ? this.tail : this._nodeAt(index);
  var prev = next.prev;
  var node = { val: val, prev: prev, next: next };
  prev.next = node;
  next.prev = node;
  this.size++;
};

/**
 * @param {number} index
 * @return {void}
 */
MyLinkedList.prototype.deleteAtIndex = function (index) {
  if (index < 0 || index >= this.size) return;
  var node = this._nodeAt(index);
  node.prev.next = node.next;
  node.next.prev = node.prev;
  this.size--;
};

