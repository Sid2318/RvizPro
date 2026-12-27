#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    // Expands around center (l, r)
    // Returns length of palindrome
    int expand(int l, int r, string& s){
        int n = s.size();

        // Expand while valid and characters match
        while(l >= 0 && r < n){
            if(s[l] != s[r]){
                break;
            }
            l--;
            r++;
        }

        // After loop l and r go one step extra
        return r - l - 1;
    }

    string longestPalindrome(string s) {
        int n = s.size();
        int ans = 0;
        string result;

        for(int i = 0; i < n; i++){

            // Even length palindrome
            int lenEven = expand(i, i+1, s);

            // Odd length palindrome
            int lenOdd = expand(i, i, s);

            if(ans < lenEven){
                ans = lenEven;
                result = s.substr(i - (lenEven - 1)/2, lenEven);
            }

            if(ans < lenOdd){
                ans = lenOdd;
                result = s.substr(i - (lenOdd - 1)/2, lenOdd);
            }
        }

        return result;
    }
};

int main() {

    Solution obj;

    // 🔹 Ready-made test cases
    vector<string> testCases = {
        "babad",
        "cbbd",
        "a",
        "ac",
        "racecar",
        "forgeeksskeegfor"
    };

    for(string s : testCases){
        cout << "Input: " << s << endl;
        cout << "Longest Palindromic Substring: "
             << obj.longestPalindrome(s) << endl;
        cout << "---------------------------" << endl;
    }

    return 0;
}

// 📌 Where This Technique Is Used
// This is called Expand Around Center technique.
// It is used in:
// 🔹 Longest Palindromic Substring (LeetCode 5)
// 🔹 Counting palindromic substrings
// 🔹 Checking palindrome in O(n²)
// 🔹 Interview problems involving symmetry
// 🔹 String pattern matching problems