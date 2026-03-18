# System Design Decisions

## Idempotency

Session creation uses MongoDB's `findOneAndUpdate` with `upsert` and `$setOnInsert`.

This guarantees that multiple identical requests with the same sessionId will only create one document.

Event creation uses a compound unique index `(sessionId, eventId)`.

If a duplicate request is received, MongoDB rejects the insert and the API safely handles the duplicate error.

---

## Concurrency Handling

MongoDB atomic operations are used instead of application-level locking.

Concurrent session creation requests resolve correctly due to the unique index on `sessionId`.

Concurrent event insertions are protected by the compound unique index `(sessionId, eventId)`.

This approach avoids race conditions while keeping the system simple.

---

## MongoDB Indexing Strategy

Sessions Collection

- `sessionId` (unique index) for fast lookup and idempotent creation
- `startedAt` for time-based queries

Events Collection

- `(sessionId, eventId)` unique index to guarantee event idempotency
- `(sessionId, timestamp)` to support efficient ordered retrieval of events

---

## Scaling Strategy

To support millions of sessions per day, the system could be scaled using:

1. MongoDB sharding with `sessionId` as shard key
2. Read replicas for read-heavy workloads
3. Event streaming (Kafka) for downstream analytics
4. Redis caching for frequently accessed session metadata
5. Partitioning event storage if sessions become extremely large

These changes would not require major modifications to the API layer.

---

## Out of Scope

The following were intentionally excluded:

- Authentication / authorization
- Background processing
- Distributed locks
- Event streaming pipelines

These were omitted to keep the implementation focused on the core requirements of the assignment.