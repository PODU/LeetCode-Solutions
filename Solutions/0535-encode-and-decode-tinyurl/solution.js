var __urlMap = new Map();
var __counter = 0;

/**
 * @param {string} longUrl
 * @return {string}
 */
var encode = function(longUrl) {
    const shortUrl = 'http://tinyurl.com/' + (__counter++);
    __urlMap.set(shortUrl, longUrl);
    return shortUrl;
};

/**
 * @param {string} shortUrl
 * @return {string}
 */
var decode = function(shortUrl) {
    return __urlMap.get(shortUrl);
};

