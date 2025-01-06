/**
 * @param {number[][]} nums1
 * @param {number[][]} nums2
 * @return {number[][]}
 */
var mergeArrays = function(nums1, nums2) {
    const res = [];
    let i = 0, j = 0;
    while (i < nums1.length && j < nums2.length) {
        if (nums1[i][0] === nums2[j][0]) { res.push([nums1[i][0], nums1[i][1] + nums2[j][1]]); i++; j++; }
        else if (nums1[i][0] < nums2[j][0]) res.push([nums1[i][0], nums1[i++][1]]);
        else res.push([nums2[j][0], nums2[j++][1]]);
    }
    while (i < nums1.length) res.push([nums1[i][0], nums1[i++][1]]);
    while (j < nums2.length) res.push([nums2[j][0], nums2[j++][1]]);
    return res;
};
