#include <bits/stdc++.h>
using namespace std;

class Solution {
private:
    int recur(vector<int>& wt, vector<int>& val, int i, int W) {
        if (i == 0) {
            if (wt[0] <= W) return val[0];
            return 0;
        }

        int notTake = recur(wt, val, i - 1, W);
        int take = INT_MIN;
        if (W >= wt[i]) {
            take = val[i] + recur(wt, val, i - 1, W - wt[i]);
        }

        return max(take, notTake);
    }

    int memo(vector<int>& wt, vector<int>& val, int i, int W, vector<vector<int>>& dp) {
        if (i == 0) {
            if (wt[0] <= W) return val[0];
            return 0;
        }

        if (dp[i][W] != -1) return dp[i][W];

        int notTake = memo(wt, val, i - 1, W, dp);
        int take = INT_MIN;
        if (W >= wt[i]) {
            take = val[i] + memo(wt, val, i - 1, W - wt[i], dp);
        }

        return dp[i][W] = max(take, notTake);
    }

    int tab(vector<int>& wt, vector<int>& val, int n, int W) {
        vector<vector<int>> dp(n, vector<int>(W + 1, 0));

        for (int w = wt[0]; w <= W; w++) {
            dp[0][w] = val[0];
        }

        for (int i = 1; i < n; i++) {
            for (int w = 0; w <= W; w++) {
                int notTake = dp[i - 1][w];
                int take = INT_MIN;
                if (w >= wt[i]) {
                    take = val[i] + dp[i - 1][w - wt[i]];
                }

                dp[i][w] = max(take, notTake);
            }
        }
        return dp[n - 1][W];
    }

    int opt(vector<int>& wt, vector<int>& val, int n, int W) {
        vector<int> prev(W + 1, 0), curr(W + 1, 0);

        for (int w = wt[0]; w <= W; w++) {
            prev[w] = val[0];
        }

        for (int i = 1; i < n; i++) {
            for (int w = 0; w <= W; w++) {
                int notTake = prev[w];
                int take = INT_MIN;
                if (w >= wt[i]) {
                    take = val[i] + prev[w - wt[i]];
                }
                curr[w] = max(take, notTake);
            }
            prev = curr;
        }
        return curr[W];
    }

    int Mopt(vector<int>& wt, vector<int>& val, int n, int W) {
        vector<int> prev(W + 1, 0);

        for (int w = wt[0]; w <= W; w++) {
            prev[w] = val[0];
        }

        for (int i = 1; i < n; i++) {
            for (int w = W; w >= 0; w--) {
                int notTake = prev[w];
                int take = INT_MIN;
                if (w >= wt[i]) {
                    take = val[i] + prev[w - wt[i]];
                }
                prev[w] = max(take, notTake);
            }
        }
        return prev[W];
    }

public:
    int knapsack(int W, vector<int>& val, vector<int>& wt) {
        int n = val.size();

        // Uncomment any version you want to test

        // return recur(wt, val, n - 1, W);

        // vector<vector<int>> dp(n, vector<int>(W + 1, -1));
        // return memo(wt, val, n - 1, W, dp);

        // return tab(wt, val, n, W);

        // return opt(wt, val, n, W);

        return Mopt(wt, val, n, W);  // Most optimized
    }
};

int main() {
    // 🔹 Ready-made example input
    int W = 7;
    vector<int> wt = {1, 3, 4, 5};
    vector<int> val = {1, 4, 5, 7};

    Solution obj;
    int ans = obj.knapsack(W, val, wt);

    cout << "Weights: ";
    for (int w : wt) cout << w << " ";
    cout << "\nValues:  ";
    for (int v : val) cout << v << " ";
    cout << "\nMax Capacity = " << W << endl;

    cout << "\n✅ Maximum value in Knapsack = " << ans << endl;

    return 0;
}
