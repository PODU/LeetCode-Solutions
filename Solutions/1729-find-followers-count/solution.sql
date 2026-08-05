# Write your MySQL query statement below
# Count followers per user, ordered by user_id.
SELECT user_id, COUNT(follower_id) AS followers_count
FROM Followers
GROUP BY user_id
ORDER BY user_id;
