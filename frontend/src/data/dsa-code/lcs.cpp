#include <bits/stdc++.h>
using namespace std;

class Solution {
private:
    int recur(int i1, int i2, string s1, string s2) {
        if (i1 < 0 || i2 < 0) {
            return 0;
        }

        if (s1[i1] == s2[i2]) {
            return 1 + recur(i1 - 1, i2 - 1, s1, s2);
        }

        return max(recur(i1, i2 - 1, s1, s2), recur(i1 - 1, i2, s1, s2));
    }

    int memo(int i1, int i2, string s1, string s2, vector<vector<int>>& dp) {
        if (i1 == 0 || i2 == 0) {
            return 0;
        }

        if (dp[i1][i2] != -1) {
            return dp[i1][i2];
        }

        if (s1[i1 - 1] == s2[i2 - 1]) {
            return dp[i1][i2] = 1 + memo(i1 - 1, i2 - 1, s1, s2, dp);
        }

        return dp[i1][i2] = max(memo(i1, i2 - 1, s1, s2, dp),
                                memo(i1 - 1, i2, s1, s2, dp));
    }

    int tab( string s1, string s2, int n1, int n2) {
        vector<vector<int>> dp(n1 + 1, vector<int>(n2 + 1, -1));

        /// base case
        for (int i = 0; i <= n1; i++)
            dp[i][0] = 0;
        for (int i = 0; i <= n2; i++)
            dp[0][i] = 0;

        for (int i = 1; i <= n1; i++) {
            for (int j = 1; j <= n2; j++) {
                if (s1[i - 1] == s2[j - 1]) {
                    dp[i][j] = 1 + dp[i - 1][j - 1];
                }
                else{
                    dp[i][j]= max(dp[i][j-1],dp[i-1][j]);
                }
            }
        }

        return dp[n1][n2];
    }

    int opt( string s1, string s2, int n1, int n2) {
        vector<int> prev(n2+1,0), curr(n2+1,0);
        
        /// base case
        for (int i = 0; i <= n2; i++)
            prev[i] = 0;

        for (int i = 1; i <= n1; i++) {
            for (int j = 1; j <= n2; j++) {
                if (s1[i - 1] == s2[j - 1]) {
                    curr[j] = 1 + prev[j - 1];
                }
                else{
                    curr[j]= max(curr[j-1],prev[j]);
                }
            }
            prev = curr;
        }

        return prev[n2];
    }

public:
    // 🔹 Print actual LCS
    string printLCS(string s1, string s2) {
        int n1 = s1.size(), n2 = s2.size();
        vector<vector<int>> dp(n1 + 1, vector<int>(n2 + 1, 0));

        // Step 1: Fill DP table
        for (int i = 1; i <= n1; i++) {
            for (int j = 1; j <= n2; j++) {
                if (s1[i - 1] == s2[j - 1])
                    dp[i][j] = 1 + dp[i - 1][j - 1];
                else
                    dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);
            }
        }

        // Step 2: Backtrack to find sequence
        string lcs = "";
        int i = n1, j = n2;
        while (i > 0 && j > 0) {
            if (s1[i - 1] == s2[j - 1]) {
                lcs += s1[i - 1];
                i--; j--;
            } else if (dp[i - 1][j] > dp[i][j - 1])
                i--;
            else
                j--;
        }

        reverse(lcs.begin(), lcs.end());
        return lcs;
    }

    // Choose which approach to run
    int longestCommonSubsequence(string text1, string text2) {
        int n1 = text1.size();
        int n2 = text2.size();

        // recur
        // return recur(n1-1,n2-1,text1,text2);

        // memo
        // vector<vector<int>> dp(n1+1, vector<int>(n2+1,-1));
        // return memo(n1,n2,text1,text2,dp);

        // tab
        // return tab(text1,text2,n1,n2);

        // opt
        return opt(text1,text2,n1,n2);
    }
};

int main() {
    Solution sol;

    string text1 = "abcde";
    string text2 = "ace";

    cout << "Text1: " << text1 << endl;
    cout << "Text2: " << text2 << endl;

    int len = sol.longestCommonSubsequence(text1, text2);
    cout << "LCS length: " << len << endl;

    string subseq = sol.printLCS(text1, text2);
    cout << "LCS string: " << subseq << endl;

    return 0;
}
