/**
 * @param {number[][]} image
 * @return {number[][]}
 */
var flipAndInvertImage = function(image) {
    for (var r = 0; r < image.length; r++) {
        var row = image[r];
        var lo = 0;
        var hi = row.length - 1;
        while (lo < hi) {
            var tmp = 1 - row[lo];
            row[lo] = 1 - row[hi];
            row[hi] = tmp;
            lo++;
            hi--;
        }
        if (lo === hi) row[lo] = 1 - row[lo];
    }
    return image;
};
