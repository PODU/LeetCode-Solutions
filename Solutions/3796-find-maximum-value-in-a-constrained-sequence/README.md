# 3796. Find Maximum Value in a Constrained Sequence

**Difficulty:** Medium
**Topics:** Array, Greedy
**Link:** https://leetcode.com/problems/find-maximum-value-in-a-constrained-sequence/

## Problem

Pointwise-maximal sequence: ub[0] = 0, ub[idx] <= maxVal; relax forward then backward with |ub[i+1] - ub[i]| <= diff[i]; answer = max ub. O(n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
