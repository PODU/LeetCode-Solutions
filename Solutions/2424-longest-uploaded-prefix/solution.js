// track which videos are uploaded and a pointer `pre` = current longest prefix. On
var LUPrefix = function(n) {
    this.seen = new Uint8Array(n + 2);
    this.pre = 0;
};
/**
 * @param {number} video
 * @return {void}
 */
LUPrefix.prototype.upload = function(video) {
    this.seen[video] = 1;
    while (this.seen[this.pre + 1]) this.pre++;
};
/**
 * @return {number}
 */
LUPrefix.prototype.longest = function() {
    return this.pre;
};
