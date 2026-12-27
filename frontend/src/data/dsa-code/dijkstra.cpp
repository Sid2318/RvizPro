#include <bits/stdc++.h>
using namespace std;

// TC = O((V+E)logV)
// SC = O(V+E)

// Dijkstra using priority_queue (min-heap)
vector<int> dijkstraPQ(int n, vector<vector<pair<int, int>>> &adj, int src)
{
    vector<int> dist(n, INT_MAX);
    dist[src] = 0;

    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> pq;
    pq.push({0, src}); // {distance, node}

    while (!pq.empty())
    {
        auto [d, u] = pq.top();
        pq.pop();

        if (d > dist[u])
            continue; // Skip outdated entry

        for (auto [v, w] : adj[u])
        {
            if (dist[u] + w < dist[v])
            {
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
        }
    }

    return dist;
}

// Dijkstra using set
vector<int> dijkstraSet(int n, vector<vector<pair<int, int>>> &adj, int src)
{
    vector<int> dist(n, INT_MAX);
    dist[src] = 0;

    set<pair<int, int>> st; // {distance, node}
    st.insert({0, src});

    while (!st.empty())
    {
        auto [d, u] = *st.begin();
        st.erase(st.begin());

        // neighbor node , neighbor distacnce
        for (auto [v, w] : adj[u])
        {
            if (dist[u] + w < dist[v])
            {
                // If v already in set, erase old distance
                if (dist[v] != INT_MAX)
                {
                    st.erase({dist[v], v});
                }
                dist[v] = dist[u] + w;
                st.insert({dist[v], v});
            }
        }
    }

    return dist;
}

int main()
{
    int n = 5; // number of nodes
    vector<vector<pair<int, int>>> adj(n);

    // Ready-made input graph (undirected weighted)
    // Graph edges: {u, v, w}
    vector<tuple<int, int, int>> edges = {
        {0, 1, 2},
        {0, 2, 4},
        {1, 2, 1},
        {1, 3, 7},
        {2, 4, 3},
        {3, 4, 1}};

    for (auto [u, v, w] : edges)
    {
        adj[u].push_back({v, w});
        adj[v].push_back({u, w}); // undirected
    }

    int src = 0;

    cout << "Dijkstra using Priority Queue:\n";
    vector<int> distPQ = dijkstraPQ(n, adj, src);
    for (int i = 0; i < n; i++)
    {
        cout << "Distance from " << src << " to " << i << " = " << distPQ[i] << "\n";
    }

    cout << "\nDijkstra using Set:\n";
    vector<int> distSet = dijkstraSet(n, adj, src);
    for (int i = 0; i < n; i++)
    {
        cout << "Distance from " << src << " to " << i << " = " << distSet[i] << "\n";
    }
}