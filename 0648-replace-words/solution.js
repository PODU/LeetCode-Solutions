/**
 * @param {string[]} dictionary
 * @param {string} sentence
 * @return {string}
 */
var replaceWords = function(dictionary, sentence) {
    const root = new Map();

    for (const word of dictionary) {
        let node = root;
        for (const ch of word) {
            if (!node.has(ch)) node.set(ch, new Map());
            node = node.get(ch);
        }
        node.set('$', word); // mark end with the root string
    }

    const shortestRoot = (word) => {
        let node = root;
        for (const ch of word) {
            if (node.has('$')) return node.get('$');
            if (!node.has(ch)) return word;
            node = node.get(ch);
        }
        return node.has('$') ? node.get('$') : word;
    };

    return sentence.split(' ').map(shortestRoot).join(' ');
};
