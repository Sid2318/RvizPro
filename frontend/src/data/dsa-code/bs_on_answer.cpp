#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    // Sorted array (IMPORTANT)
    vector<int> v = {1, 3, 3, 5, 7, 9, 9, 12};

    int x = 5;
    int L = 3, R = 9;

    cout << "Array: ";
    for (int i : v) cout << i << " ";
    cout << "\n\n";

    // 1️⃣ Count elements > x
    int cnt_greater = v.end() - upper_bound(v.begin(), v.end(), x);
    cout << "Elements > " << x << " : " << cnt_greater << "\n";

    // 2️⃣ Count elements >= x
    int cnt_greater_equal = v.end() - lower_bound(v.begin(), v.end(), x);
    cout << "Elements >= " << x << " : " << cnt_greater_equal << "\n";

    // 3️⃣ Count elements < x
    int cnt_less = lower_bound(v.begin(), v.end(), x) - v.begin();
    cout << "Elements < " << x << " : " << cnt_less << "\n";

    // 4️⃣ Count elements <= x
    int cnt_less_equal = upper_bound(v.begin(), v.end(), x) - v.begin();
    cout << "Elements <= " << x << " : " << cnt_less_equal << "\n";

    // 5️⃣ Count elements in range [L, R]
    int cnt_range = upper_bound(v.begin(), v.end(), R)
                  - lower_bound(v.begin(), v.end(), L);
    cout << "Elements in range [" << L << ", " << R << "] : " << cnt_range << "\n";

    return 0;
}
