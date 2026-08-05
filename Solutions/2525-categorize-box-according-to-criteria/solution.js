/**
 * @param {number} length
 * @param {number} width
 * @param {number} height
 * @param {number} mass
 * @return {string}
 */
// A box is bulky if any dimension >= 1e4 or the volume >= 1e9, and heavy if mass >= 100
var categorizeBox = function(length, width, height, mass) {
    const bulky = length >= 10000 || width >= 10000 || height >= 10000 ||
                  length * width * height >= 1e9;
    const heavy = mass >= 100;
    if (bulky && heavy) return 'Both';
    if (bulky) return 'Bulky';
    if (heavy) return 'Heavy';
    return 'Neither';
};
