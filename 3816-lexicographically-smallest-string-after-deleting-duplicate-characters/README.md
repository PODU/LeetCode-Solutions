# 3816. Lexicographically Smallest String After Deleting Duplicate Characters

**Difficulty:** Hard
**Topics:** Hash Table, String, Stack, Greedy, Monotonic Stack
**Link:** https://leetcode.com/problems/lexicographically-smallest-string-after-deleting-duplicate-characters/

## Problem

Every letter must keep >= 1 copy. Greedy stack: pop a larger top when another copy exists later or the stack already holds a second copy; push everything; finally strip trailing chars that are stack-duplicates. O(26n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
