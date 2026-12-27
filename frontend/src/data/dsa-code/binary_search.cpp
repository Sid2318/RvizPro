#include <bits/stdc++.h>
using namespace std;

// ---------------- Manual Binary Search Functions ----------------

// LOWER BOUND: First index where arr[i] >= x
int lowerBoundBS(vector<int>& arr, int x) {
    int l = 0, r = arr.size()-1, ans = arr.size();
    while(l <= r) {
        int mid = (l+r)/2;
        if(arr[mid] >= x) {
            ans = mid;
            r = mid - 1;
        } else l = mid + 1;
    }
    return ans;
}

// UPPER BOUND: First index where arr[i] > x
int upperBoundBS(vector<int>& arr, int x) {
    int l = 0, r = arr.size()-1, ans = arr.size();
    while(l <= r) {
        int mid = (l+r)/2;
        if(arr[mid] > x) {
            ans = mid;
            r = mid - 1;
        } else l = mid + 1;
    }
    return ans;
}

// FIRST OCCURRENCE
int firstOccBS(vector<int>& arr, int x) {
    int l = 0, r = arr.size()-1, ans = -1;
    while(l <= r) {
        int mid = (l+r)/2;
        if(arr[mid] == x) {
            ans = mid;
            r = mid - 1;
        } else if(arr[mid] < x) l = mid + 1;
        else r = mid - 1;
    }
    return ans;
}

// LAST OCCURRENCE
int lastOccBS(vector<int>& arr, int x) {
    int l = 0, r = arr.size()-1, ans = -1;
    while(l <= r) {
        int mid = (l+r)/2;
        if(arr[mid] == x) {
            ans = mid;
            l = mid + 1;
        } else if(arr[mid] > x) r = mid - 1;
        else l = mid + 1;
    }
    return ans;
}

// FLOOR (largest value <= x)
int floorValueBS(vector<int>& arr, int x) {
    int l = 0, r = arr.size()-1, ans = -1;
    while(l <= r) {
        int mid = (l+r)/2;
        if(arr[mid] <= x) {
            ans = arr[mid];
            l = mid + 1;
        } else r = mid - 1;
    }
    return ans;
}

// CEIL (smallest value >= x)
int ceilValueBS(vector<int>& arr, int x) {
    int l = 0, r = arr.size()-1, ans = -1;
    while(l <= r) {
        int mid = (l+r)/2;
        if(arr[mid] >= x) {
            ans = arr[mid];
            r = mid - 1;
        } else l = mid + 1;
    }
    return ans;
}

// FIND MIN in Rotated Sorted Array
int findMin(vector<int>& nums) {
        int s = 0, e = nums.size() - 1;
        int ans = INT_MAX;

        while(s<=e){
            int mid = s + (e-s)/2;

            if(nums[s]<=nums[e]){
                ans = min(ans,nums[s]);
                break;
            }

            if(nums[s] <= nums[mid]){ //this is sorted
                ans = min(ans, nums[s]);
                s = mid+1;
            }
            else{
                ans = min(ans, nums[mid]);
                e = mid-1;
            }
        }
        return ans;
    }

// RANGE using first & last occurrence
vector<int> searchRange(vector<int>& nums, int target) {
    int first = firstOccBS(nums, target);
    if(first == -1) return {-1,-1};
    int last = lastOccBS(nums, target);
    return {first, last};
}

// ---------------- Main ----------------
int main() {
    vector<int> arr = {1, 2, 4, 6, 6, 6, 8, 10};
    int x = 6;

    cout << "=== Manual Binary Search Implementations ===\n";
    cout << "Lower Bound Index: " << lowerBoundBS(arr, x) << endl;
    cout << "Upper Bound Index: " << upperBoundBS(arr, x) << endl;
    cout << "First Occurrence: " << firstOccBS(arr, x) << endl;
    cout << "Last Occurrence: " << lastOccBS(arr, x) << endl;
    cout << "Floor Value: " << floorValueBS(arr, x) << endl;
    cout << "Ceil Value: " << ceilValueBS(arr, x) << endl;

    // Demonstrate findMin
    vector<int> rotated = {4,5,6,7,0,1,2};
    cout << "\nMinimum in rotated array: " << findMin(rotated) << endl;

    return 0;
}
