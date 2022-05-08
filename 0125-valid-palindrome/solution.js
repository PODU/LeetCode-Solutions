/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function(s) {
    const isAlnum = (c) =>
        (c >= 48 && c <= 57) || // 0-9
        (c >= 97 && c <= 122); // a-z (after lowercasing)

    const lower = (c) => (c >= 65 && c <= 90 ? c + 32 : c);

    let i = 0;
    let j = s.length - 1;

    while (i < j) {
        let left = lower(s.charCodeAt(i));
        while (i < j && !isAlnum(left)) {
            i++;
            left = lower(s.charCodeAt(i));
        }

        let right = lower(s.charCodeAt(j));
        while (i < j && !isAlnum(right)) {
            j--;
            right = lower(s.charCodeAt(j));
        }

        if (i < j) {
            if (left !== right) return false;
            i++;
            j--;
        }
    }

    return true;
};
