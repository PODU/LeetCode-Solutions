-- return each player's first login date (earliest event_date per player)

SELECT player_id, MIN(event_date) AS first_login
FROM Activity
GROUP BY player_id;
