var Robot = function(width, height) {
    this.w = width;
    this.h = height;
    this.P = 2 * (width + height - 2);
    this.pos = 0;
    this.total = 0;
};

/**
 * @param {number} num
 * @return {void}
 */
Robot.prototype.step = function(num) {
    this.total += num;
    this.pos = (this.pos + num) % this.P;
};

Robot.prototype._info = function() {
    const w = this.w, h = this.h, pos = this.pos;
    let x, y, dir;
    if (pos === 0) { x = 0; y = 0; dir = this.total === 0 ? 'East' : 'South'; }
    else if (pos < w) { x = pos; y = 0; dir = 'East'; }
    else if (pos < w + h - 1) { x = w - 1; y = pos - (w - 1); dir = 'North'; }
    else if (pos < 2 * w + h - 2) { y = h - 1; x = (w - 1) - (pos - (w + h - 2)); dir = 'West'; }
    else { x = 0; y = (h - 1) - (pos - (2 * w + h - 3)); dir = 'South'; }
    return [x, y, dir];
};

/**
 * @return {number[]}
 */
Robot.prototype.getPos = function() {
    const info = this._info();
    return [info[0], info[1]];
};

/**
 * @return {string}
 */
Robot.prototype.getDir = function() {
    return this._info()[2];
};
