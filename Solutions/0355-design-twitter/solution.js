// A global monotonically increasing timestamp orders every tweet

var Twitter = function () {
  this.time = 0;
  /** @type {Map<number, {time:number,id:number}[]>} */
  this.tweets = new Map();
  /** @type {Map<number, Set<number>>} */
  this.following = new Map();
};

/**
 * @param {number} userId
 * @param {number} tweetId
 * @return {void}
 */
Twitter.prototype.postTweet = function (userId, tweetId) {
  if (!this.tweets.has(userId)) {
    this.tweets.set(userId, []);
  }
  this.tweets.get(userId).push({ time: this.time++, id: tweetId });
};

/**
 * @param {number} userId
 * @return {number[]}
 */
Twitter.prototype.getNewsFeed = function (userId) {
  const sources = new Set([userId]);
  const followees = this.following.get(userId);
  if (followees) {
    for (const f of followees) sources.add(f);
  }

  const candidates = [];
  for (const uid of sources) {
    const list = this.tweets.get(uid);
    if (list) {
      for (let i = Math.max(0, list.length - 10); i < list.length; i++) {
        candidates.push(list[i]);
      }
    }
  }

  candidates.sort((a, b) => b.time - a.time);

  const feed = [];
  for (let i = 0; i < candidates.length && i < 10; i++) {
    feed.push(candidates[i].id);
  }
  return feed;
};

/**
 * @param {number} followerId
 * @param {number} followeeId
 * @return {void}
 */
Twitter.prototype.follow = function (followerId, followeeId) {
  if (followerId === followeeId) return;
  if (!this.following.has(followerId)) {
    this.following.set(followerId, new Set());
  }
  this.following.get(followerId).add(followeeId);
};

/**
 * @param {number} followerId
 * @param {number} followeeId
 * @return {void}
 */
Twitter.prototype.unfollow = function (followerId, followeeId) {
  const set = this.following.get(followerId);
  if (set) set.delete(followeeId);
};
