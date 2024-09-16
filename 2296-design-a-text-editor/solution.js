var TextEditor = function() {
    this.left = [];
    this.right = [];
};
TextEditor.prototype._tail = function() {
    const L = this.left.length;
    return this.left.slice(Math.max(0, L - 10)).join('');
};
/**
 * @param {string} text
 * @return {void}
 */
TextEditor.prototype.addText = function(text) {
    for (const ch of text) this.left.push(ch);
};
/**
 * @param {number} k
 * @return {number}
 */
TextEditor.prototype.deleteText = function(k) {
    let d = 0;
    while (k-- > 0 && this.left.length) { this.left.pop(); d++; }
    return d;
};
/**
 * @param {number} k
 * @return {string}
 */
TextEditor.prototype.cursorLeft = function(k) {
    while (k-- > 0 && this.left.length) this.right.push(this.left.pop());
    return this._tail();
};
/**
 * @param {number} k
 * @return {string}
 */
TextEditor.prototype.cursorRight = function(k) {
    while (k-- > 0 && this.right.length) this.left.push(this.right.pop());
    return this._tail();
};
