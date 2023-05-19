/**
 * @param {string[]} words
 */
// trie of REVERSED words. Keep only the last maxWordLength stream
var StreamChecker = function(words) {
    this.root = {};
    this.maxLen = 0;
    for (const w of words) {
        if (w.length > this.maxLen) this.maxLen = w.length;
        let node = this.root;
        for (let i = w.length - 1; i >= 0; i--) {
            const ch = w[i];
            if (!node[ch]) node[ch] = {};
            node = node[ch];
        }
        node.end = true;
    }
    this.buffer = [];
};

/**
 * @param {character} letter
 * @return {boolean}
 */
StreamChecker.prototype.query = function(letter) {
    this.buffer.push(letter);
    if (this.buffer.length > this.maxLen) this.buffer.shift();

    let node = this.root;
    for (let i = this.buffer.length - 1; i >= 0; i--) {
        node = node[this.buffer[i]];
        if (!node) return false;
        if (node.end) return true;
    }
    return false;
};
