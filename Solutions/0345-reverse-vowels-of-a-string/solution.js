/**
 * @param {string} s
 * @return {string}
 */
var reverseVowels = function(s) {
    const vowels = new Set(['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U']);
    const chars = s.split('');
    let left = 0;
    let right = chars.length - 1;
    while (left < right) {
        while (left < right && !vowels.has(chars[left])) left++;
        while (left < right && !vowels.has(chars[right])) right--;
        if (left < right) {
            const tmp = chars[left];
            chars[left] = chars[right];
            chars[right] = tmp;
            left++;
            right--;
        }
    }
    return chars.join('');
};
