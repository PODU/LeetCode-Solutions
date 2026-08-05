# 3872. Longest Arithmetic Sequence After Changing At Most One Element

**Difficulty:** Medium
**Topics:** Array, Enumeration
**Link:** https://leetcode.com/problems/longest-arithmetic-sequence-after-changing-at-most-one-element/

## Problem

left/right arithmetic run lengths with their diffs. Replacing j tries the candidate common differences {left diff, right diff, (b-a)/2}: a side keeps its full run only when its diff matches; the join needs b - a == 2d. O(n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
