# 3897. Maximum Value of Concatenated Binary Segments

**Difficulty:** Hard
**Topics:** Array, Greedy, Sorting
**Link:** https://leetcode.com/problems/maximum-value-of-concatenated-binary-segments/

## Problem

Fixed total length: maximize lexicographically. Sort segments by the classic concat comparator (b+a vs a+b), then fold value with pow2 mod. O(total length * log n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
