# 1997. First Day Where You Have Been in All the Rooms

**Difficulty:** Medium
**Topics:** Array, Dynamic Programming, Prefix Sum
**Link:** https://leetcode.com/problems/first-day-where-you-have-been-in-all-the-rooms/

## Problem

f[i+1]=2*f[i]-f[nextVisit[i]]+2 mod 1e9+7 (first-arrival day recurrence).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
