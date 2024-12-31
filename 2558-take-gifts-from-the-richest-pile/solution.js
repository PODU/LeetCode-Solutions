/**
 * @param {number[]} gifts
 * @param {number} k
 * @return {number}
 */
var pickGifts = function(gifts, k) {
    for (let s = 0; s < k; s++) {
        let mi = 0;
        for (let i = 1; i < gifts.length; i++) if (gifts[i] > gifts[mi]) mi = i;
        gifts[mi] = Math.floor(Math.sqrt(gifts[mi]));
    }
    let sum = 0;
    for (const g of gifts) sum += g;
    return sum;
};
