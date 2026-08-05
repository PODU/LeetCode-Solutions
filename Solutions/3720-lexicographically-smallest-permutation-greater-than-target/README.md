# 3720. Lexicographically Smallest Permutation Greater Than Target

**Difficulty:** Medium
**Topics:** Hash Table, String, Greedy, Counting, Enumeration
**Link:** https://leetcode.com/problems/lexicographically-smallest-permutation-greater-than-target/

## Problem

Longest matchable prefix of target wins: walk i keeping multiset after removing target[0..i-1]; remember largest i where some char > target[i] remains. Answer = target[0..i-1] + that char + rest ascending. O(26n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
