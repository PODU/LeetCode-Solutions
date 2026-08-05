// map name -> time list; per query bucket each time into
var TweetCounts = function() {
    this.tweets = new Map();
};

/**
 * @param {string} tweetName
 * @param {number} time
 * @return {void}
 */
TweetCounts.prototype.recordTweet = function(tweetName, time) {
    if (!this.tweets.has(tweetName)) this.tweets.set(tweetName, []);
    this.tweets.get(tweetName).push(time);
};

/**
 * @param {string} freq
 * @param {string} tweetName
 * @param {number} startTime
 * @param {number} endTime
 * @return {number[]}
 */
TweetCounts.prototype.getTweetCountsPerFrequency = function(freq, tweetName, startTime, endTime) {
    const chunk = freq === 'minute' ? 60 : freq === 'hour' ? 3600 : 86400;
    const buckets = new Array(
        Math.floor((endTime - startTime) / chunk) + 1).fill(0);
    for (const time of this.tweets.get(tweetName) || []) {
        if (time >= startTime && time <= endTime) {
            buckets[Math.floor((time - startTime) / chunk)]++;
        }
    }
    return buckets;
};
