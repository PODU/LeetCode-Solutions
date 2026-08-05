/**
 * @param {string} s
 * @return {boolean}
 */
// since the string has no leading zeros, a second segment of ones can
var checkOnesSegment = function(s) {
    return !s.includes('01');
};
