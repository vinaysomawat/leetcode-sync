# Write your MySQL query statement below
SELECT * from Cinema C WHERE C.description != 'boring' && C.id%2!=0 ORDER BY C.rating DESC