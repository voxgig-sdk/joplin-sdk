---
name: joplin-sdk-ts
description: "Call the Joplin Data API through its generated SDK for TypeScript: build a client, test offline with the mock client, and use its entities (Folder, Note, Tag). Use when writing or changing code that calls this API."
---

# Joplin SDK for TypeScript

The Joplin Data API, served by the Clipper Server that the Joplin desktop application runs locally.

## Set up

- TypeScript: install it from the release tag at https://github.com/voxgig-sdk/joplin-sdk/tags. The test client is `JoplinSDK.test()`.

## Rules

- Every entity operation returns the entity, not plain data: `list`
  returns one entity per record, and the record is read through the
  entity's data accessor.
- The test client answers from an in-memory mock, with no network and no
  credentials, so a first test needs neither.
- The client's direct method sends a request to a route no entity
  covers, and its prepare method builds the request without sending it.

## Entities

### Folder

| Operation | Method | Route |
| --- | --- | --- |
| `list` | GET | `/folders` |
| `load` | GET | `/folders/{id}` |
| `create` | POST | `/folders` |
| `update` | PUT | `/folders/{id}` |
| `remove` | DELETE | `/folders/{id}` |

### Note

| Operation | Method | Route |
| --- | --- | --- |
| `list` | GET | `/notes` |
| `load` | GET | `/notes/{id}` |
| `create` | POST | `/notes` |
| `update` | PUT | `/notes/{id}` |
| `remove` | DELETE | `/notes/{id}` |

### Tag

| Operation | Method | Route |
| --- | --- | --- |
| `list` | GET | `/tags` |
| `load` | GET | `/tags/{id}` |
| `create` | POST | `/tags` |
| `update` | PUT | `/tags/{id}` |
| `remove` | DELETE | `/tags/{id}` |

## Reference

README.md and REFERENCE.md beside this file give every signature and example.
