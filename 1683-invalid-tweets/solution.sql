-- tweets whose content length exceeds 15 characters

SELECT tweet_id
FROM Tweets
WHERE CHAR_LENGTH(content) > 15;
