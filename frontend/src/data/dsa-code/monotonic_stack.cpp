#include <bits/stdc++.h>
using namespace std;

vector<int> nextGreaterElements(vector<int>& nums) {
    int n = nums.size();
    vector<int> ans(n, -1);
    stack<int> st; // store indices

    for (int i = 0; i < n; i++) {
        // Maintain decreasing stack
        while (!st.empty() && nums[i] > nums[st.top()]) {
            ans[st.top()] = nums[i];
            st.pop();
        }
        st.push(i);
    }
    return ans;
}

// nse = is increasing 1,2,3..
// nge is decreing 8,6,4..

int main() {
    vector<int> nums = {2, 1, 5, 3, 4};
    vector<int> ans = nextGreaterElements(nums);

    for (int x : ans) cout << x << " ";
    // Output: 5 5 -1 4 -1
}
