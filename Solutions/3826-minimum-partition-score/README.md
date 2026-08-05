# 3826. Minimum Partition Score

**Difficulty:** Hard
**Topics:** Array, Divide and Conquer, Dynamic Programming, Queue, Prefix Sum, Monotonic Queue
**Link:** https://leetcode.com/problems/minimum-partition-score/

## Problem

score = (sum of part-sum squares + total) / 2, so minimize sum of squares over exactly-k partitions. Cost (P[j]-P[i])^2 obeys the quadrangle inequality -> divide-and-conquer optimization per layer. O(k n log n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
