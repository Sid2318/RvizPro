#include <bits/stdc++.h>
using namespace std;

/*
====================================================
PATTERN 1: FIXED SIZE SLIDING WINDOW
KEYWORDS:
- Window size = K (constant)
- Contiguous subarray
- Add new element, remove old element
USE CASES:
- Max sum subarray of size K
- Average of subarrays
====================================================
*/
int maxSumSubarraySizeK(vector<int> &a, int k)
{
    int sum = 0, maxi = INT_MIN;

    for (int i = 0; i < a.size(); i++)
    {
        sum += a[i];

        if (i >= k - 1)
        {
            maxi = max(maxi, sum);
            sum -= a[i - (k - 1)];
        }
    }
    return maxi;
}

/*
====================================================
PATTERN 2: VARIABLE SIZE SLIDING WINDOW
KEYWORDS:
- Longest / shortest
- Condition based window
- Expand (right), shrink (left)
USE CASES:
- Longest subarray sum <= K
====================================================
*/
int longestSubarraySumLEK(vector<int> &a, int k)
{
    int l = 0, sum = 0, ans = 0;

    for (int r = 0; r < a.size(); r++)
    {
        sum += a[r];

        while (sum > k)
        {
            sum -= a[l++];
        }
        ans = max(ans, r - l + 1);
    }
    return ans;
}

/*
====================================================
PATTERN 3: FREQUENCY BASED SLIDING WINDOW
KEYWORDS:
- HashMap / Frequency array
- Unique / repeating characters
USE CASES:
- Longest substring without repeating characters
====================================================
*/
int longestSubstringWithoutRepeating(string s)
{
    vector<int> freq(256, 0);
    int l = 0, ans = 0;

    for (int r = 0; r < s.size(); r++)
    {
        freq[s[r]]++;

        while (freq[s[r]] > 1)
        {
            freq[s[l]]--;
            l++;
        }
        ans = max(ans, r - l + 1);
    }
    return ans;
}

/*
====================================================
PATTERN 4: AT MOST K DISTINCT CHARACTERS
KEYWORDS:
- HashMap.size() <= K
- Count subarrays
USE CASES:
- Substrings with at most K distinct
====================================================
*/
int atMostKDistinct(string s, int k)
{
    unordered_map<char, int> mp;
    int l = 0, ans = 0;

    for (int r = 0; r < s.size(); r++)
    {
        mp[s[r]]++;

        while (mp.size() > k)
        {
            mp[s[l]]--;
            if (mp[s[l]] == 0)
                mp.erase(s[l]);
            l++;
        }
        ans += (r - l + 1);
    }
    return ans;
}

/*
====================================================
PATTERN 5: EXACTLY K DISTINCT CHARACTERS
KEYWORDS:
- Exactly K = AtMost(K) - AtMost(K-1)
USE CASES:
- Substrings with exactly K distinct
====================================================
*/
int exactlyKDistinct(string s, int k)
{
    return atMostKDistinct(s, k) - atMostKDistinct(s, k - 1);
}

/*
====================================================
PATTERN 6: FIXED WINDOW + FREQUENCY MATCH
KEYWORDS:
- Anagram
- Sliding window with count match
USE CASES:
- Count anagrams of pattern in text
====================================================
*/
int countAnagrams(string s, string p)
{
    vector<int> freq(26, 0);
    for (char c : p)
        freq[c - 'a']++;

    int l = 0, count = p.size(), ans = 0;

    for (int r = 0; r < s.size(); r++)
    {
        if (freq[s[r] - 'a']-- > 0)
            count--;

        if (r - l + 1 == p.size())
        {
            if (count == 0)
                ans++;

            if (freq[s[l] - 'a']++ >= 0)
                count++;
            l++;
        }
    }
    return ans;
}

/*
====================================================
PATTERN 7: DEQUE BASED SLIDING WINDOW
KEYWORDS:
- Max / Min in window
- Monotonic deque
USE CASES:
- Maximum in sliding window
====================================================
*/
vector<int> maxSlidingWindow(vector<int> &a, int k)
{
    deque<int> dq;
    vector<int> ans;

    for (int i = 0; i < a.size(); i++)
    {
        while (!dq.empty() && dq.front() <= i - k)
            dq.pop_front();

        while (!dq.empty() && a[dq.back()] < a[i])
            dq.pop_back();

        dq.push_back(i);

        if (i >= k - 1)
            ans.push_back(a[dq.front()]);
    }
    return ans;
}

/*
====================================================
PATTERN 8: BINARY ARRAY SLIDING WINDOW
KEYWORDS:
- Flip at most K zeros
- Max consecutive ones
USE CASES:
- Longest subarray of 1s after K flips
====================================================
*/
int longestOnes(vector<int> &a, int k)
{
    int l = 0, zeros = 0, ans = 0;

    for (int r = 0; r < a.size(); r++)
    {
        if (a[r] == 0)
            zeros++;

        while (zeros > k)
        {
            if (a[l] == 0)
                zeros--;
            l++;
        }
        ans = max(ans, r - l + 1);
    }
    return ans;
}

/*
====================================================
PATTERN 9: CHARACTER REPLACEMENT WINDOW
KEYWORDS:
- Max frequency trick
- Window never shrinks maxFreq
USE CASES:
- Longest repeating character replacement
====================================================
*/
int characterReplacement(string s, int k)
{
    vector<int> freq(26, 0);
    int l = 0, maxFreq = 0, ans = 0;

    for (int r = 0; r < s.size(); r++)
    {
        freq[s[r] - 'A']++;
        maxFreq = max(maxFreq, freq[s[r] - 'A']);

        while ((r - l + 1) - maxFreq > k)
        {
            freq[s[l] - 'A']--;
            l++;
        }
        ans = max(ans, r - l + 1);
    }
    return ans;
}

// 1. Window length = r - l + 1
// 2. Count subarrays = r - l + 1
// 3. Exactly K = AtMost(K) - AtMost(K-1)
// 4. Character replace → window - maxFreq <= k
// 5. Deque front = answer

/*
====================================================
MAIN FUNCTION
READY MADE INPUTS FOR ALL QUESTIONS
====================================================
*/
int main()
{

    vector<int> arr1 = {2, 1, 5, 1, 3, 2};
    cout << "Max sum subarray size K: " << maxSumSubarraySizeK(arr1, 3) << endl;

    vector<int> arr2 = {4, 1, 1, 1, 2, 3, 5};
    cout << "Longest subarray sum <= K: " << longestSubarraySumLEK(arr2, 5) << endl;

    string s1 = "abcabcbb";
    cout << "Longest substring without repeating: "
         << longestSubstringWithoutRepeating(s1) << endl;

    string s2 = "pqpqs";
    cout << "Exactly K distinct substrings: "
         << exactlyKDistinct(s2, 2) << endl;

    string s3 = "cbaebabacd", p = "abc";
    cout << "Count anagrams: " << countAnagrams(s3, p) << endl;

    vector<int> arr3 = {1, 3, -1, -3, 5, 3, 6, 7};
    vector<int> res = maxSlidingWindow(arr3, 3);
    cout << "Max sliding window: ";
    for (int x : res)
        cout << x << " ";
    cout << endl;

    vector<int> bin = {1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0};
    cout << "Longest ones after K flips: " << longestOnes(bin, 2) << endl;

    string s4 = "AABABBA";
    cout << "Character replacement result: "
         << characterReplacement(s4, 1) << endl;

    return 0;
}
