# 3748. Count Stable Subarrays

**Difficulty:** Hard
**Topics:** Array, Binary Search, Prefix Sum
**Link:** https://leetcode.com/problems/count-stable-subarrays/

## Problem

Stable = non-decreasing. b[i] = end of the maximal run from i; runs are intervals so b is constant per run. Per query [l,r]: starts i in the run containing r give a triangular sum; earlier starts use prefix sums of (b[i] - i + 1). O(n + q).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
