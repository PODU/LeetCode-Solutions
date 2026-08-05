// trie where each node holds child links and an end-of-word flag
var WordDictionary = function() {
  this.root = { children: Object.create(null), isEnd: false };
};

/**
 * @param {string} word
 * @return {void}
 */
WordDictionary.prototype.addWord = function(word) {
  let node = this.root;
  for (const ch of word) {
    if (!node.children[ch]) {
      node.children[ch] = { children: Object.create(null), isEnd: false };
    }
    node = node.children[ch];
  }
  node.isEnd = true;
};

/**
 * @param {string} word - may contain '.' matching any single letter.
 * @return {boolean}
 */
WordDictionary.prototype.search = function(word) {
  const dfs = (node, i) => {
    if (i === word.length) return node.isEnd;
    const ch = word[i];
    if (ch === '.') {
      for (const key in node.children) {
        if (dfs(node.children[key], i + 1)) return true;
      }
      return false;
    }
    const next = node.children[ch];
    return next ? dfs(next, i + 1) : false;
  };
  return dfs(this.root, 0);
};

