# Write your MySQL query statement below
# Latest 2020 login per user, excluding users with no 2020 login.
SELECT user_id, MAX(time_stamp) AS last_stamp
FROM Logins
WHERE YEAR(time_stamp) = 2020
GROUP BY user_id;
