/**
 * @param {number} timeToLive
 */
// store each token's expiry time in a map. generate/renew set the
var AuthenticationManager = function(timeToLive) {
    this.ttl = timeToLive;
    this.tokens = new Map(); // tokenId -> expiry time
};

/**
 * @param {string} tokenId
 * @param {number} currentTime
 * @return {void}
 */
AuthenticationManager.prototype.generate = function(tokenId, currentTime) {
    this.tokens.set(tokenId, currentTime + this.ttl);
};

/**
 * @param {string} tokenId
 * @param {number} currentTime
 * @return {void}
 */
AuthenticationManager.prototype.renew = function(tokenId, currentTime) {
    const exp = this.tokens.get(tokenId);
    if (exp !== undefined && exp > currentTime) {
        this.tokens.set(tokenId, currentTime + this.ttl);
    }
};

/**
 * @param {number} currentTime
 * @return {number}
 */
AuthenticationManager.prototype.countUnexpiredTokens = function(currentTime) {
    let count = 0;
    for (const exp of this.tokens.values()) if (exp > currentTime) count++;
    return count;
};
