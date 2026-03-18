# Conversation Session Service

Backend service for managing conversation sessions and events for a Voice AI platform.

Built using:

- NestJS
- TypeScript
- MongoDB
- Mongoose

---

## Setup

Install dependencies

npm install

---

## Run Project

npm run start:dev

---

## MongoDB

The project expects a local MongoDB instance:

mongodb://localhost:27017/voice-ai

---

## API Endpoints

Create / Upsert Session

POST /sessions

Add Event

POST /sessions/:sessionId/events

Get Session With Events

GET /sessions/:sessionId?limit=20&offset=0

Complete Session

POST /sessions/:sessionId/complete

---

## Design Goals

The system prioritizes:

• idempotent APIs  
• concurrency safety  
• clean architecture  
• scalable data access patterns  

MongoDB indexing and atomic operations are used to guarantee correctness under concurrent requests.