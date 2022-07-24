/**
 * @param {string} preorder
 * @return {boolean}
 */
// slot counting
var isValidSerialization = function(preorder) {
    const tokens = preorder.split(',');
    let slots = 1;

    for (let i = 0; i < tokens.length; i++) {
        slots--;
        if (slots < 0) return false;
        if (tokens[i] !== '#') slots += 2;
    }
    return slots === 0;
};
