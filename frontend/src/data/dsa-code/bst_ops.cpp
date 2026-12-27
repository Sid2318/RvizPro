#include <bits/stdc++.h>
using namespace std;

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int x) {
        val = x;
        left = right = NULL;
    }
};

///////////////////////
// INSERT INTO BST
///////////////////////
TreeNode* insertBST(TreeNode* root, int val) {
    if (!root) return new TreeNode(val);

    if (val < root->val)
        root->left = insertBST(root->left, val);
    else
        root->right = insertBST(root->right, val);

    return root;
}

///////////////////////
// INORDER TRAVERSAL
///////////////////////
void inorder(TreeNode* root) {
    if (!root) return;
    inorder(root->left);
    cout << root->val << " ";
    inorder(root->right);
}

///////////////////////
// VALIDATE BST
///////////////////////
bool validateBST(TreeNode* root, long minVal, long maxVal) {
    if (!root) return true;

    if (root->val <= minVal || root->val >= maxVal)
        return false;

    return validateBST(root->left, minVal, root->val) &&
           validateBST(root->right, root->val, maxVal);
}

///////////////////////
// KTH SMALLEST
///////////////////////
void kthSmallest(TreeNode* root, int &k, int &ans) {
    if (!root) return;

    kthSmallest(root->left, k, ans);
    k--;
    if (k == 0) {
        ans = root->val;
        return;
    }
    kthSmallest(root->right, k, ans);
}

///////////////////////
// FLOOR & CEIL
///////////////////////
int floorBST(TreeNode* root, int key) {
    int floor = -1;
    while (root) {
        if (root->val == key) return key;
        if (root->val < key) {
            floor = root->val;
            root = root->right;
        } else {
            root = root->left;
        }
    }
    return floor;
}

int ceilBST(TreeNode* root, int key) {
    int ceil = -1;
    while (root) {
        if (root->val == key) return key;
        if (root->val > key) {
            ceil = root->val;
            root = root->left;
        } else {
            root = root->right;
        }
    }
    return ceil;
}

///////////////////////
// INORDER SUCCESSOR
///////////////////////
TreeNode* inorderSuccessor(TreeNode* root, TreeNode* p) {
    TreeNode* succ = NULL;
    while (root) {
        if (p->val < root->val) {
            succ = root;
            root = root->left;
        } else {
            root = root->right;
        }
    }
    return succ;
}

///////////////////////
// LEFT VIEW
///////////////////////
void leftView(TreeNode* root) {
    if (!root) return;

    queue<TreeNode*> q;
    q.push(root);

    while (!q.empty()) {
        int n = q.size();
        for (int i = 1; i <= n; i++) {
            TreeNode* node = q.front(); q.pop();
            if (i == 1) cout << node->val << " ";
            if (node->left) q.push(node->left);
            if (node->right) q.push(node->right);
        }
    }
}

///////////////////////
// RIGHT VIEW
///////////////////////
void rightView(TreeNode* root) {
    if (!root) return;

    queue<TreeNode*> q;
    q.push(root);

    while (!q.empty()) {
        int n = q.size();
        for (int i = 1; i <= n; i++) {
            TreeNode* node = q.front(); q.pop();
            if (i == n) cout << node->val << " ";
            if (node->left) q.push(node->left);
            if (node->right) q.push(node->right);
        }
    }
}

///////////////////////
// VERTICAL ORDER
///////////////////////
void verticalOrder(TreeNode* root) {
    map<int, vector<int>> mp;
    queue<pair<TreeNode*, int>> q;

    q.push({root, 0});

    while (!q.empty()) {
        auto [node, hd] = q.front();
        q.pop();

        mp[hd].push_back(node->val);

        if (node->left) q.push({node->left, hd - 1});
        if (node->right) q.push({node->right, hd + 1});
    }

    for (auto it : mp) {
        for (int val : it.second)
            cout << val << " ";
        cout << endl;
    }
}

///////////////////////
// MAIN FUNCTION
///////////////////////
int main() {

    TreeNode* root = NULL;

    // Insert nodes
    vector<int> values = {10, 5, 15, 2, 7, 20};
    for (int v : values)
        root = insertBST(root, v);

    cout << "Inorder Traversal: ";
    inorder(root);
    cout << "\n";

    cout << "Is Valid BST: " 
         << validateBST(root, LONG_MIN, LONG_MAX) << endl;

    int k = 3, ans = -1;
    kthSmallest(root, k, ans);
    cout << "3rd Smallest: " << ans << endl;

    cout << "Floor of 8: " << floorBST(root, 8) << endl;
    cout << "Ceil of 8: " << ceilBST(root, 8) << endl;

    TreeNode* succ = inorderSuccessor(root, root->left);
    cout << "Inorder Successor of 5: " << succ->val << endl;

    cout << "Left View: ";
    leftView(root);
    cout << "\n";

    cout << "Right View: ";
    rightView(root);
    cout << "\n";

    cout << "Vertical Order:\n";
    verticalOrder(root);

    return 0;
}
