/**
 * @param {string} characters
 * @param {number} combinationLength
 */
var CombinationIterator = function(characters, combinationLength) {
    this.combos = [];
    this.pos = 0;
    const n = characters.length;
    const current = [];
    const dfs = (idx) => {
        if (current.length === combinationLength) {
            this.combos.push(current.join(''));
            return;
        }
        for (let i = idx; i < n; i++) {
            current.push(characters[i]);
            dfs(i + 1);
            current.pop();
        }
    };
    dfs(0);
};

/**
 * @return {string}
 */
CombinationIterator.prototype.next = function() {
    return this.combos[this.pos++];
};

/**
 * @return {boolean}
 */
CombinationIterator.prototype.hasNext = function() {
    return this.pos < this.combos.length;
};
