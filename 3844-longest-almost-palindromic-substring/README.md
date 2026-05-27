# 3844. Longest Almost-Palindromic Substring

**Difficulty:** Medium
**Topics:** Two Pointers, String, Dynamic Programming
**Link:** https://leetcode.com/problems/longest-almost-palindromic-substring/

## Problem

pal[i][j] table + mm[i][j] = outermost mismatching pair (walk inward while ends match). Almost-palindromic iff whole is a palindrome (removing a middle char keeps it one) or the single mismatch resolves by dropping one end. O(n^2), n <= 2500.

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
