WITH agg AS (
    SELECT
        book_id,
        COUNT(*) AS total,
        MAX(session_rating) AS mx,
        MIN(session_rating) AS mn,
        SUM(CASE WHEN session_rating <= 2 OR session_rating >= 4 THEN 1 ELSE 0 END) AS extremes,
        MAX(CASE WHEN session_rating >= 4 THEN 1 ELSE 0 END) AS has_high,
        MAX(CASE WHEN session_rating <= 2 THEN 1 ELSE 0 END) AS has_low
    FROM reading_sessions
    GROUP BY book_id
)
SELECT
    b.book_id,
    b.title,
    b.author,
    b.genre,
    b.pages,
    (a.mx - a.mn) AS rating_spread,
    ROUND(a.extremes / a.total, 2) AS polarization_score
FROM books b
JOIN agg a ON a.book_id = b.book_id
WHERE a.total >= 5 AND a.has_high = 1 AND a.has_low = 1 AND a.extremes / a.total >= 0.6
ORDER BY polarization_score DESC, b.title DESC;
