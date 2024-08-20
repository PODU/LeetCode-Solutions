/**
 * @param {character[]} keys
 * @param {string[]} values
 * @param {string[]} dictionary
 */
var Encrypter = function(keys, values, dictionary) {
    this.enc = new Map();
    for (let i = 0; i < keys.length; i++) this.enc.set(keys[i], values[i]);
    this.count = new Map();
    for (const w of dictionary) {
        const e = this._encrypt(w);
        if (e !== '') this.count.set(e, (this.count.get(e) || 0) + 1);
    }
};
Encrypter.prototype._encrypt = function(word) {
    let out = '';
    for (const ch of word) {
        const v = this.enc.get(ch);
        if (v === undefined) return '';
        out += v;
    }
    return out;
};
/**
 * @param {string} word1
 * @return {string}
 */
Encrypter.prototype.encrypt = function(word1) {
    return this._encrypt(word1);
};
/**
 * @param {string} word2
 * @return {number}
 */
Encrypter.prototype.decrypt = function(word2) {
    return this.count.get(word2) || 0;
};
