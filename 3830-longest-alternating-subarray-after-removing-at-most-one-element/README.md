# 3830. Longest Alternating Subarray After Removing At Most One Element

**Difficulty:** Hard
**Topics:** Array, Dynamic Programming, Enumeration
**Link:** https://leetcode.com/problems/longest-alternating-subarray-after-removing-at-most-one-element/

## Problem

end[i]/start[i] = longest alternating run ending/starting at i (with the sign of the last/first comparison). Removing j joins end[j-1] and start[j+1] when the bridge comparison alternates with both sides. O(n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
