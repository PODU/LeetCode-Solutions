/**
 * @param {string} ransomNote
 * @param {string} magazine
 * @return {boolean}
 */
var canConstruct = function(ransomNote, magazine) {
    var counts = new Array(26).fill(0);
    var a = 'a'.charCodeAt(0);
    for (var i = 0; i < magazine.length; i++) {
        counts[magazine.charCodeAt(i) - a]++;
    }
    for (var j = 0; j < ransomNote.length; j++) {
        if (--counts[ransomNote.charCodeAt(j) - a] < 0) {
            return false;
        }
    }
    return true;
};
