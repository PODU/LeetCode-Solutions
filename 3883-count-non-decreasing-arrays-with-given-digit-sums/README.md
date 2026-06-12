# 3883. Count Non Decreasing Arrays With Given Digit Sums

**Difficulty:** Hard
**Topics:** Array, Dynamic Programming, Prefix Sum
**Link:** https://leetcode.com/problems/count-non-decreasing-arrays-with-given-digit-sums/

## Problem

Module-scope buckets of values 0..5000 by digit sum; per position merge the previous (value, count) list with the new bucket via two pointers and running prefix sums. O(n * bucket) per call, buckets precomputed once.

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
