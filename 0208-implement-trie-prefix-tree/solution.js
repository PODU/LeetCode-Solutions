var Trie = function() {
    this.root = {};
};

/**
 * @param {string} word
 * @return {void}
 */
Trie.prototype.insert = function(word) {
    let node = this.root;
    for (const ch of word) {
        if (!node[ch]) node[ch] = {};
        node = node[ch];
    }
    node.end = true;
};

/**
 * @param {string} word
 * @return {boolean}
 */
Trie.prototype.search = function(word) {
    const node = this._traverse(word);
    return node !== null && node.end === true;
};

/**
 * @param {string} prefix
 * @return {boolean}
 */
Trie.prototype.startsWith = function(prefix) {
    return this._traverse(prefix) !== null;
};

/**
 * @param {string} key
 * @return {Object|null}
 */
Trie.prototype._traverse = function(key) {
    let node = this.root;
    for (const ch of key) {
        if (!node[ch]) return null;
        node = node[ch];
    }
    return node;
};
