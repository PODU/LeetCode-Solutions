# 3951. Minimum Energy to Maintain Brightness

**Difficulty:** Medium
**Topics:** Array, Sorting
**Link:** https://leetcode.com/problems/minimum-energy-to-maintain-brightness/

## Problem

b bulbs illuminate at most min(n, 3b) positions and that is achievable (space them 3 apart), so bulbs needed = ceil(brightness / 3). Energy = bulbs * total union length of the intervals. O(k log k).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
