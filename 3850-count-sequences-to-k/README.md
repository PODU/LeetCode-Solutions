# 3850. Count Sequences to K

**Difficulty:** Hard
**Topics:** Array, Math, Dynamic Programming, Memoization, Number Theory
**Link:** https://leetcode.com/problems/count-sequences-to-k/

## Problem

nums[i] in 1..6 => val = 2^a 3^b 5^c. DP over exponent triples in a Map; answer 0 unless k factors over {2,3,5}. n <= 19, states bounded. O(n * states * 3).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
