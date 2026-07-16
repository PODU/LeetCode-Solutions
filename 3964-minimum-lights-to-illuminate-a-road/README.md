# 3964. Minimum Lights to Illuminate a Road

**Difficulty:** Medium
**Topics:** 
**Link:** https://leetcode.com/problems/minimum-lights-to-illuminate-a-road/

## Problem

Mark existing coverage with a diff array, then greedy: at the leftmost dark position p place a radius-1 bulb at p+1 (covers p..p+2). O(n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
