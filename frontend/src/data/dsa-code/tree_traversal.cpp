#include <bits/stdc++.h>
using namespace std;

// ---------------- TREE NODE ----------------
struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;

    TreeNode(int x) {
        val = x;
        left = right = NULL;
    }
};

// ---------------- INORDER (L -> Root -> R) ----------------
void inorder(TreeNode* root) {
    if(!root) return;

    inorder(root->left);
    cout << root->val << " ";
    inorder(root->right);
}

// ---------------- PREORDER (Root -> L -> R) ----------------
void preorder(TreeNode* root) {
    if(!root) return;

    cout << root->val << " ";
    preorder(root->left);
    preorder(root->right);
}

// ---------------- POSTORDER (L -> R -> Root) ----------------
void postorder(TreeNode* root) {
    if(!root) return;

    postorder(root->left);
    postorder(root->right);
    cout << root->val << " ";
}

// ---------------- LEVEL ORDER (BFS) ----------------
void levelOrder(TreeNode* root) {
    if(!root) return;

    queue<TreeNode*> q;
    q.push(root);

    while(!q.empty()) {
        TreeNode* node = q.front();
        q.pop();

        cout << node->val << " ";

        if(node->left) q.push(node->left);
        if(node->right) q.push(node->right);
    }
}

// ---------------- ZIG ZAG TRAVERSAL ----------------
void zigzag(TreeNode* root) {
    if(!root) return;

    queue<TreeNode*> q;
    q.push(root);
    bool leftToRight = true;

    while(!q.empty()) {
        int size = q.size();
        vector<int> level(size);

        for(int i = 0; i < size; i++) {
            TreeNode* node = q.front();
            q.pop();

            int index = leftToRight ? i : size - 1 - i;
            level[index] = node->val;

            if(node->left) q.push(node->left);
            if(node->right) q.push(node->right);
        }

        for(int x : level)
            cout << x << " ";

        leftToRight = !leftToRight;
    }
}

// ---------------- MAIN FUNCTION ----------------
int main() {

    /*
        Constructing this tree:

                1
              /   \
             2     3
            / \     \
           4   5     6
    */

    TreeNode* root = new TreeNode(1);
    root->left = new TreeNode(2);
    root->right = new TreeNode(3);
    root->left->left = new TreeNode(4);
    root->left->right = new TreeNode(5);
    root->right->right = new TreeNode(6);

    cout << "Inorder Traversal: ";
    inorder(root);
    cout << endl;

    cout << "Preorder Traversal: ";
    preorder(root);
    cout << endl;

    cout << "Postorder Traversal: ";
    postorder(root);
    cout << endl;

    cout << "Level Order Traversal: ";
    levelOrder(root);
    cout << endl;

    cout << "Zig-Zag Traversal: ";
    zigzag(root);
    cout << endl;

    return 0;
}
