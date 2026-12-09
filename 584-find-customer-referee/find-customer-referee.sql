# Write your MySQL query statement below
SELECT C.name AS name FROM Customer C WHERE C.referee_id!=2 OR C.referee_id IS null