/**
 * @param {string} sentence
 * @param {number} discount
 * @return {string}
 */
var discountPrices = function(sentence, discount) {
    const isPrice = (w) => w.length > 1 && w[0] === '$' && /^[0-9]+$/.test(w.slice(1));
    return sentence.split(' ').map(w => {
        if (!isPrice(w)) return w;
        const value = Number(w.slice(1));
        const cents = value * (100 - discount); // hundredths of a dollar
        const dollars = Math.floor(cents / 100);
        const frac = cents % 100;
        return '$' + dollars + '.' + String(frac).padStart(2, '0');
    }).join(' ');
};
