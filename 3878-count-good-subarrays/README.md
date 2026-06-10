# 3878. Count Good Subarrays

**Difficulty:** Hard
**Topics:** Array, Stack, Bit Manipulation, Monotonic Stack
**Link:** https://leetcode.com/problems/count-good-subarrays/

## Problem

OR of a subarray is a superset of every element, so it can only "appear" as an element equal to it. Maintain the O(30) distinct-OR groups per r (value, l-range); for a group v the good l's are those <= last occurrence of value v. O(n * 30).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
