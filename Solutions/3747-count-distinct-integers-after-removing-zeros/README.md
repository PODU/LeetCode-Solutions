# 3747. Count Distinct Integers After Removing Zeros

**Difficulty:** Medium
**Topics:** Math, Dynamic Programming
**Link:** https://leetcode.com/problems/count-distinct-integers-after-removing-zeros/

## Problem

removeZeros(x) <= x and is zero-free, and every zero-free y <= n maps to itself, so the answer is the count of zero-free integers in [1, n]. Digit count: sum 9^k for shorter lengths + digit walk for equal length. O(digits).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
