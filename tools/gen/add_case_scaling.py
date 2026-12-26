"""Adds a 3-level progressive `scaling` section to each system-design case study.

Each case gets `scaling`: a list of 3 levels (Prototype -> Growth -> Hyperscale).
Every level has:
  level   short tag          (e.g. "Level 1")
  label   what stage it is   (e.g. "Prototype / MVP")
  scale   users & actions    (the load this design is built for)
  arch    flow nodes         (the whole architecture at this level, reuses <Flow/>)
  summary one-line rationale
  changes [{what, why}]       what we ADD at this level and WHY it is needed now

Run from repo root:  python tools/gen/add_case_scaling.py
"""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
CASES = os.path.normpath(os.path.join(HERE, "..", "..", "backend", "src", "data", "cases.json"))

SCALING = {
    "url-shortener": [
        {
            "level": "Level 1", "label": "Prototype / MVP",
            "scale": "~1K users · ~10 writes/sec · a few GB",
            "arch": ["Client", "App server", "SQL DB"],
            "summary": "One app server and one SQL database do everything.",
            "changes": [
                {"what": "Single app server", "why": "Traffic is tiny, so one box handles create + redirect logic with room to spare. No reason to add moving parts yet."},
                {"what": "One relational DB (code, long_url, created_at)", "why": "ACID storage out of the box. The auto-increment primary key doubles as a unique counter."},
                {"what": "base62 of the primary key", "why": "No separate ID service needed — encode the row's auto-increment ID to get a short, collision-free code."},
            ],
        },
        {
            "level": "Level 2", "label": "Growth",
            "scale": "~1M writes/day (~12/sec) · ~1.2K redirects/sec · read-heavy",
            "arch": ["Client", "Load balancer", "App servers ×N", "Redis cache", "SQL primary + read replicas"],
            "summary": "Reads dominate, so cache hot links and spread load across stateless servers.",
            "changes": [
                {"what": "Load balancer + several stateless app servers", "why": "One server is now a bottleneck and a single point of failure. Statelessness lets us add servers horizontally and survive one dying."},
                {"what": "Redis cache on the redirect path", "why": "A handful of popular links drive most reads. An in-memory cache answers them in sub-millisecond time and shields the DB from the 100:1 read load."},
                {"what": "Read replicas", "why": "Redirects are pure reads. Replicas scale read throughput without touching the write path."},
            ],
        },
        {
            "level": "Level 3", "label": "Hyperscale",
            "scale": "100M+ writes/day (~1.2K/sec) · 100K+ redirects/sec · ~36 TB",
            "arch": ["User", "CDN / anycast edge", "LB", "App servers", "Redis cluster", "Sharded KV store", "Kafka → analytics"],
            "summary": "Global low latency, sharded storage, and a dedicated ID service.",
            "changes": [
                {"what": "CDN / anycast edge", "why": "Users are worldwide. Serving cacheable 301 redirects from the nearest edge cuts latency from hundreds of ms to tens."},
                {"what": "Sharded key-value store (shard by code hash)", "why": "36 TB and thousands of writes/sec outgrow a single DB. Consistent-hash shards spread both data and load, with replicas per shard for reads."},
                {"what": "Distributed ID service (counter ranges / Snowflake)", "why": "A single auto-increment row is now a hot bottleneck and SPOF. Each app reserves a block of IDs (or uses Snowflake) so code generation needs no coordination."},
                {"what": "Kafka + async click aggregation", "why": "Counting clicks inline would slow the hot redirect. Emit a click event to a queue and aggregate analytics offline so redirects stay fast."},
            ],
        },
    ],
    "id-generator": [
        {
            "level": "Level 1", "label": "Single service",
            "scale": "hundreds of IDs/sec · one application",
            "arch": ["App", "DB auto-increment / ticket server", "ID"],
            "summary": "Let one database hand out IDs with an auto-increment column.",
            "changes": [
                {"what": "DB auto-increment or a single ticket server", "why": "At low volume a central counter is dead simple, gives perfectly ordered IDs, and one round trip per ID is cheap."},
            ],
        },
        {
            "level": "Level 2", "label": "Many instances",
            "scale": "thousands of IDs/sec · multiple app servers",
            "arch": ["App servers ×N", "Reserve block of 1,000", "Local hand-out", "IDs"],
            "summary": "Remove the per-ID round trip by reserving ID ranges in bulk.",
            "changes": [
                {"what": "Range allocation (each app reserves 1,000 IDs at a time)", "why": "A DB hit per ID can't keep up. Reserving a block lets each server hand out IDs locally and only talk to the DB once per block."},
                {"what": "Two ticket servers (odd / even step)", "why": "Removes the single counter as a point of failure while keeping IDs roughly ordered."},
            ],
        },
        {
            "level": "Level 3", "label": "Global, millions/sec",
            "scale": "millions of IDs/sec · many datacenters · no coordination",
            "arch": ["timestamp 41", "datacenter 5", "machine 5", "sequence 12", "→ 64-bit ID"],
            "summary": "Snowflake: every machine builds sortable IDs locally, zero network calls.",
            "changes": [
                {"what": "Snowflake 64-bit layout", "why": "At millions/sec any central service is a bottleneck. Packing time + machine + sequence lets each node mint 4,096 IDs/ms with no coordination, and IDs stay time-sortable."},
                {"what": "ZooKeeper assigns datacenter/machine bits", "why": "IDs are only unique if no two machines share the same bits. A coordination service hands out the machine IDs once, at startup."},
                {"what": "Clock-skew handling", "why": "The whole scheme leans on time. If the clock goes backward, the node must wait or refuse rather than risk duplicate IDs."},
            ],
        },
    ],
    "key-value-store": [
        {
            "level": "Level 1", "label": "Single node",
            "scale": "fits on one machine · millions of keys",
            "arch": ["Client", "Single node", "Memory + disk"],
            "summary": "One node keeps a hash map in memory and persists to disk.",
            "changes": [
                {"what": "Single node, in-memory index + disk", "why": "When all data fits on one box, get/put is a simple map lookup. No partitioning or replication complexity needed."},
            ],
        },
        {
            "level": "Level 2", "label": "Distributed + replicated",
            "scale": "outgrows one box · needs to survive node loss",
            "arch": ["Client", "Coordinator", "Consistent-hash ring", "Replica 1 / 2 / 3", "Quorum R+W"],
            "summary": "Spread keys around a hash ring and keep N copies of each.",
            "changes": [
                {"what": "Consistent hashing across several nodes", "why": "Data no longer fits on one machine. A hash ring partitions keys and moves only a little data when nodes join or leave."},
                {"what": "Replication factor N (=3) + quorum R/W", "why": "A single copy means data loss when a node dies. Three copies plus R + W > N give durability and tunable consistency."},
            ],
        },
        {
            "level": "Level 3", "label": "Massive scale",
            "scale": "hundreds of nodes · billions of keys · multi-region",
            "arch": ["Virtual nodes", "Gossip failure detection", "Hinted handoff", "Merkle anti-entropy", "LSM storage"],
            "summary": "Failures are normal, so the system self-balances and self-heals.",
            "changes": [
                {"what": "Virtual nodes", "why": "With hundreds of machines, hashing by physical node leaves hot spots. Many virtual nodes per machine even out the load."},
                {"what": "Gossip + sloppy quorum + hinted handoff", "why": "At this scale something is always down. Gossip detects dead nodes; hinted handoff parks writes on a neighbor so writes stay available."},
                {"what": "Merkle-tree anti-entropy", "why": "Replicas drift after failures. Comparing Merkle trees finds and repairs only the differing ranges cheaply."},
                {"what": "LSM-tree engine (commit log → memtable → SSTables)", "why": "Sustains very high write throughput by turning random writes into sequential ones, with Bloom filters to speed reads."},
            ],
        },
    ],
    "web-crawler": [
        {
            "level": "Level 1", "label": "Single crawler",
            "scale": "thousands of pages · one machine",
            "arch": ["Seed URLs", "In-memory queue", "Fetcher", "Parser", "Seen set"],
            "summary": "One process with an in-memory queue and a seen-set.",
            "changes": [
                {"what": "In-memory frontier queue + visited set", "why": "For a small crawl the whole URL frontier fits in RAM, so a plain queue and hash set are enough to avoid re-fetching."},
            ],
        },
        {
            "level": "Level 2", "label": "Large single-site / multi-site",
            "scale": "millions of pages · politeness matters",
            "arch": ["Durable frontier", "DNS cache", "Per-host queues", "Bloom URL-seen", "Content hash", "Storage"],
            "summary": "Make the frontier durable and the crawler polite.",
            "changes": [
                {"what": "Durable frontier + Bloom filter for URL-seen", "why": "Millions of URLs no longer fit in RAM. A disk-backed frontier survives restarts; a Bloom filter checks 'seen?' in tiny memory."},
                {"what": "Per-host queues with delay", "why": "Hammering one domain gets you blocked. One queue per host with a crawl delay enforces politeness and respects robots.txt."},
                {"what": "DNS cache + content-seen hashing", "why": "DNS lookups and duplicate pages waste huge time. Caching DNS and hashing page content skip redundant work."},
            ],
        },
        {
            "level": "Level 3", "label": "Web-scale",
            "scale": "billions of pages · ~400 pages/sec · 500 TB/month",
            "arch": ["Hash(host)", "Crawler node N", "Own host queues", "Priority + freshness", "Distributed storage"],
            "summary": "Partition the whole web by host across many crawler nodes.",
            "changes": [
                {"what": "Partition URLs by host-hash across nodes", "why": "No single machine crawls billions of pages. Hashing by host keeps all of one site's politeness on one node, so no cross-node coordination is needed."},
                {"what": "Priority + freshness in the frontier", "why": "You can't crawl everything equally. Important pages crawl first and changing pages recrawl sooner."},
                {"what": "Selective headless rendering + simhash", "why": "JS-heavy pages need a browser (expensive, used sparingly); simhash skips near-duplicate content at scale."},
            ],
        },
    ],
    "notification": [
        {
            "level": "Level 1", "label": "Inline sending",
            "scale": "thousands/day · best-effort",
            "arch": ["App", "Provider (FCM / SES)", "Device"],
            "summary": "The app calls the provider directly, in request.",
            "changes": [
                {"what": "Direct synchronous call to a provider", "why": "At low volume a blocking call to APNs/FCM/SES is simplest. A rare failure is acceptable, so no queue is needed."},
            ],
        },
        {
            "level": "Level 2", "label": "Reliable & decoupled",
            "scale": "millions/day · must not lose important messages",
            "arch": ["Services", "Notification API", "Per-channel queues", "Workers", "Retry + DLQ", "Providers"],
            "summary": "Put a queue between senders and providers so failures don't cascade.",
            "changes": [
                {"what": "Notification API + per-channel queues", "why": "Inline sending ties the caller's latency to the provider's. Queues absorb bursts and isolate channels, so an SMS outage can't block email."},
                {"what": "Persistence + retry with backoff + dead-letter queue", "why": "Important notifications must not vanish on a transient failure. Persist every one, retry, and park the hopeless ones in a DLQ for inspection."},
                {"what": "Dedupe store (event ID)", "why": "At-least-once delivery means duplicates. Checking a seen-event store before sending keeps users from being spammed twice."},
            ],
        },
        {
            "level": "Level 3", "label": "High scale & priority",
            "scale": "tens of millions/day · 50× flash-sale bursts",
            "arch": ["Sharded priority queues", "Rate limiter", "Preference service + cache", "Provider failover", "Analytics pipeline"],
            "summary": "Prioritize urgent messages, throttle, and track delivery.",
            "changes": [
                {"what": "Priority queues (OTP/security over marketing)", "why": "During a burst, a login OTP can't wait behind a million promos. Separate priority lanes guarantee urgent messages go first."},
                {"what": "Rate limiting + preference service with cache", "why": "Respect provider limits and per-user opt-out/quiet-hours without a DB hit per message, by caching preferences."},
                {"what": "Multi-provider failover + analytics", "why": "A single provider outage shouldn't stop delivery; tracking sent/delivered/opened closes the loop on reliability."},
            ],
        },
    ],
    "news-feed": [
        {
            "level": "Level 1", "label": "Compute on read",
            "scale": "hundreds of users · pull model",
            "arch": ["Read feed", "Get friends", "Fetch recent posts", "Merge + sort", "Response"],
            "summary": "Build each feed at read time from friends' posts.",
            "changes": [
                {"what": "Fanout-on-read (pull) from one DB", "why": "With few users, querying a handful of friends' recent posts and sorting them live is simple and needs no extra infrastructure."},
            ],
        },
        {
            "level": "Level 2", "label": "Precomputed feeds",
            "scale": "millions of DAU · feed under 200 ms",
            "arch": ["New post", "Fanout workers", "Per-user feed cache", "Read from cache", "Sharded post store"],
            "summary": "Push posts into followers' caches so reads are instant.",
            "changes": [
                {"what": "Fanout-on-write into a per-user feed cache (Redis)", "why": "Computing feeds live can't hit 200 ms at millions of reads/sec. Pre-building each user's feed list makes a read a single cache fetch."},
                {"what": "Sharded post store", "why": "Posts outgrow one DB; sharding spreads writes and lets the content cache serve hot post bodies."},
            ],
        },
        {
            "level": "Level 3", "label": "Hybrid + ranked",
            "scale": "300M DAU · ~17K reads/sec · celebrities w/ millions of followers",
            "arch": ["Feed cache (push)", "+ Celebrity posts (pull)", "Merge", "ML ranking", "CDN for media"],
            "summary": "Mix push and pull, then rank with ML.",
            "changes": [
                {"what": "Hybrid push/pull", "why": "Fanning out a celebrity's post to 10M caches is a write storm. Push for normal users, pull celebrity posts at read time, then merge — best of both."},
                {"what": "Multi-layer caches (feed / content / graph) + ML ranking", "why": "Each layer removes a different hot lookup; an ML model ranks by affinity and engagement instead of pure recency."},
                {"what": "CDN for media", "why": "Images and video dominate bandwidth; edge caching keeps the feed fast and origin cost down."},
            ],
        },
    ],
    "chat": [
        {
            "level": "Level 1", "label": "Single server",
            "scale": "small user base · one machine",
            "arch": ["Client", "WebSocket", "Chat server", "SQL DB"],
            "summary": "One server holds all connections and stores messages in SQL.",
            "changes": [
                {"what": "Single WebSocket server + SQL message table", "why": "At small scale one box can hold every live connection and a relational DB easily stores the message history."},
            ],
        },
        {
            "level": "Level 2", "label": "Split & durable",
            "scale": "growing · reliable delivery",
            "arch": ["Client", "LB", "Stateless API", "Chat servers", "Presence", "Queue", "Wide-column store"],
            "summary": "Separate stateless APIs from stateful connection servers.",
            "changes": [
                {"what": "Stateless API services behind an LB", "why": "Login, profile and group management don't need a socket. Separating them lets each tier scale on its own."},
                {"what": "Dedicated chat (connection) + presence servers", "why": "WebSockets are stateful; isolating them makes deploys and failover manageable, and presence gets its own heartbeat path."},
                {"what": "Message queue + wide-column store keyed by (channel, msg_id)", "why": "A queue routes a message to the recipient's server; a wide-column store handles append-heavy, time-ordered history better than SQL."},
            ],
        },
        {
            "level": "Level 3", "label": "Massive scale",
            "scale": "50M DAU · ~23K msg/sec · multi-device, groups",
            "arch": ["Service discovery (consistent hash)", "Connection servers", "Per-member inbox queues", "Sharded store", "Snowflake msg IDs"],
            "summary": "Spread millions of sockets and fan out group messages efficiently.",
            "changes": [
                {"what": "Service discovery with consistent hashing", "why": "One server holds only ~100K sockets. A discovery layer maps each user to a connection server and rebalances when servers change."},
                {"what": "Per-member inbox queues + last_seen_id sync", "why": "Group delivery and multi-device sync need each member to pull what they missed; an inbox per member plus a last-seen cursor does this reliably."},
                {"what": "Sharded wide-column store + Snowflake message IDs", "why": "200 GB/day of messages must shard; sortable Snowflake IDs give a total order within each channel."},
            ],
        },
    ],
    "autocomplete": [
        {
            "level": "Level 1", "label": "In-memory trie",
            "scale": "small query set · one server",
            "arch": ["Query table", "Build trie", "Walk prefix", "Return matches"],
            "summary": "Load all queries into a trie and search it per keystroke.",
            "changes": [
                {"what": "Single in-memory trie, rebuilt on deploy", "why": "For a small corpus the whole trie fits in RAM and walking it per prefix is fast enough — no caching layer required."},
            ],
        },
        {
            "level": "Level 2", "label": "Top-K + replicas",
            "scale": "~24K QPS · under 100 ms",
            "arch": ["Browser (debounced)", "LB", "Trie replicas (RAM)", "Node top-5", "Offline aggregation"],
            "summary": "Precompute top-K at each node and serve from many replicas.",
            "changes": [
                {"what": "Top-K list stored at each trie node", "why": "Searching a whole subtree per keystroke is too slow at 24K QPS. Precomputing the top 5 at each node makes a lookup O(prefix length)."},
                {"what": "Multiple in-RAM trie replicas behind an LB", "why": "One server can't serve the QPS; identical read-only replicas scale reads linearly."},
                {"what": "Offline batch aggregation (Spark/MapReduce)", "why": "Counting query frequencies live is expensive; aggregating logs daily is cheap and freshness of a day is fine."},
            ],
        },
        {
            "level": "Level 3", "label": "Global & multilingual",
            "scale": "global traffic · many languages · trending",
            "arch": ["CDN / browser cache", "Sharded trie (by prefix)", "Trending layer", "Filter layer"],
            "summary": "Shard the trie, cache hot prefixes, and layer in trending.",
            "changes": [
                {"what": "Shard trie by first letter(s), balanced by traffic", "why": "The full trie no longer fits on one machine, and 's' has far more queries than 'x', so shards are sized by traffic not alphabet."},
                {"what": "CDN / browser caching of hot prefixes", "why": "Popular prefixes repeat constantly; caching them at the edge cuts both latency and backend load."},
                {"what": "Separate trending layer + filter layer", "why": "A daily rebuild misses breaking queries, so a small real-time layer handles trends; a filter removes offensive suggestions after top-K."},
            ],
        },
    ],
    "youtube": [
        {
            "level": "Level 1", "label": "Store & serve",
            "scale": "small · few uploads/day",
            "arch": ["Client", "Upload service", "Object storage", "Metadata DB"],
            "summary": "Upload the original file and serve it straight back.",
            "changes": [
                {"what": "Upload to object storage + metadata DB", "why": "At low volume you can store one copy and stream it directly; no transcoding farm or CDN is justified yet."},
            ],
        },
        {
            "level": "Level 2", "label": "Transcode & stream",
            "scale": "growing · smooth playback on any network",
            "arch": ["Original", "Transcode queue", "Parallel encoders", "HLS/DASH segments", "CDN (popular)"],
            "summary": "Encode many qualities and stream adaptively via a CDN.",
            "changes": [
                {"what": "Transcoding pipeline (queue + parallel workers)", "why": "Devices and networks vary. Encoding each video to several resolutions/bitrates lets any client play smoothly; parallel workers keep up with uploads."},
                {"what": "Adaptive bitrate (HLS/DASH) segments", "why": "Cutting video into short multi-quality segments lets the player switch quality on the fly as bandwidth changes."},
                {"what": "CDN for popular videos", "why": "Egress is the dominant cost and latency source. Serving hot videos from edges is far cheaper and faster than from origin."},
            ],
        },
        {
            "level": "Level 3", "label": "Global platform",
            "scale": "millions DAU · ~150 TB/day uploads · worldwide",
            "arch": ["Geo upload", "DAG transcoding", "Multi-tier CDN (edge → regional → origin)", "On-demand encode (long tail)", "DRM"],
            "summary": "A global, cost-optimized pipeline for upload, encode, and delivery.",
            "changes": [
                {"what": "DAG transcoding at scale", "why": "A video becomes split → encode → thumbnail → watermark → merge. Modeling it as a DAG of idempotent tasks lets thousands run in parallel with retries."},
                {"what": "Multi-tier CDN + on-demand encoding for the long tail", "why": "Pre-encoding and edge-caching every rarely-watched video wastes money. Serve hot content from edges; encode/serve rare content on demand."},
                {"what": "Geo-distributed uploads + DRM", "why": "Uploading to the nearest region speeds ingestion; DRM and watermarks protect content globally."},
            ],
        },
    ],
    "google-drive": [
        {
            "level": "Level 1", "label": "Whole-file store",
            "scale": "small · upload & download",
            "arch": ["Client", "Upload service", "Object storage", "Metadata DB"],
            "summary": "Upload the whole file; poll to see changes.",
            "changes": [
                {"what": "Whole-file upload to object storage + SQL metadata", "why": "At small scale, storing complete files and polling for updates is the simplest thing that works."},
            ],
        },
        {
            "level": "Level 2", "label": "Block sync",
            "scale": "growing · low-bandwidth sync across devices",
            "arch": ["File", "Split 4MB blocks", "Hash blocks", "Upload only changed", "Notification service"],
            "summary": "Sync only the blocks that changed and push updates.",
            "changes": [
                {"what": "Block-level split (4 MB) + delta sync", "why": "Re-uploading a whole file on a one-line edit wastes bandwidth. Splitting into hashed blocks means only changed blocks move."},
                {"what": "Block servers + notification service (long-poll/WS)", "why": "Block servers handle compress/encrypt/upload; a notification channel tells other devices to pull changes instead of polling constantly."},
                {"what": "Strong-consistency metadata DB + conflict handling", "why": "The file tree must be correct, so metadata uses an ACID DB; offline edits on two devices are resolved by keeping both as a conflicted copy."},
            ],
        },
        {
            "level": "Level 3", "label": "Planet-scale storage",
            "scale": "50M users · up to ~500 PB · never lose data",
            "arch": ["Cross-user dedupe", "Versioning (block hashes)", "Cold tiering (Glacier)", "Multi-region replication", "Sharded metadata"],
            "summary": "Deduplicate, version, tier, and replicate everything.",
            "changes": [
                {"what": "Cross-user deduplication", "why": "If everyone filled their quota you'd need 500 PB. Storing identical blocks (same hash) once across versions and users saves enormous space."},
                {"what": "Versioning via block-hash lists + cold tiering", "why": "A new version only adds changed blocks; capping versions and moving old/cold data to cheap storage (Glacier) controls cost."},
                {"what": "Multi-region replication + sharded metadata", "why": "Data must survive a region outage, and the metadata for billions of files must shard across many DBs."},
            ],
        },
    ],
}


def main():
    with open(CASES, encoding="utf-8") as f:
        cases = json.load(f)
    missing = []
    for c in cases:
        s = SCALING.get(c["id"])
        if s is None:
            missing.append(c["id"])
            continue
        c["scaling"] = s
    with open(CASES, "w", encoding="utf-8") as f:
        json.dump(cases, f, ensure_ascii=False, indent=2)
        f.write("\n")
    print("Updated", len(cases) - len(missing), "cases with scaling.")
    if missing:
        print("No scaling defined for:", ", ".join(missing))


if __name__ == "__main__":
    main()
