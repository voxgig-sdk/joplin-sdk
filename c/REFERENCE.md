# Joplin C SDK Reference

Complete API reference for the Joplin C SDK.


## JoplinSDK

### Constructor

```c
#include "core/api.h"

PNError* err = NULL;
JoplinSDK* client = joplin_sdk_new(options, &err);
```

Create a new SDK client instance. `options` is a `voxgig_value*` map
(`NULL` for none).

**Parameters (`options` map keys):**

| Key | Value type | Description |
| --- | --- | --- |
| `apikey` | `string` | API key for authentication. |
| `base` | `string` | Base URL of the API server. |
| `prefix` | `string` | URL path prefix prepended to all requests. |
| `suffix` | `string` | URL path suffix appended to all requests. |
| `headers` | `map` | Headers sent with every request. |
| `feature` | `map` | Feature activation flags. |
| `system` | `map` | System overrides, such as a custom fetch function. |
| `tls` | `map` | Trust for the transport's TLS: `fingerprint`, the server certificate's SHA-256, bare or colon-paired, or `ca`, a PEM trusted as the authority. Verification stays on. |


### Test Constructor

#### `JoplinSDK* test_sdk(voxgig_value* testopts, voxgig_value* sdkopts)`

Create a test client with mock features active. Both arguments may be
`NULL`.

```c
JoplinSDK* client = test_sdk(NULL, NULL);
```


### Entity Accessors

#### `Entity* joplin_folder(JoplinSDK* client, voxgig_value* entopts)`

Create a new `Folder` entity instance. Pass `NULL` for no initial
options.

#### `Entity* joplin_note(JoplinSDK* client, voxgig_value* entopts)`

Create a new `Note` entity instance. Pass `NULL` for no initial
options.

#### `Entity* joplin_tag(JoplinSDK* client, voxgig_value* entopts)`

Create a new `Tag` entity instance. Pass `NULL` for no initial
options.

#### `voxgig_value* sdk_direct(JoplinSDK* client, voxgig_value* fetchargs, PNError** err)`

Make a direct HTTP request to any API endpoint. Returns a result map with
`ok`, `status`, `headers`, and `data` (or `err` on failure). This escape
hatch never sets `*err` for a non-2xx response — branch on
`getp(result, "ok")`.

**Parameters (`fetchargs` map keys):**

| Key | Value type | Description |
| --- | --- | --- |
| `path` | `string` | URL path with optional `{param}` placeholders. |
| `method` | `string` | HTTP method (default: `"GET"`). |
| `params` | `map` | Path parameter values. |
| `query` | `map` | Query string parameters. |
| `headers` | `map` | Request headers (merged with defaults). |
| `body` | `any` | Request body (maps are JSON-serialized). |

#### `voxgig_value* sdk_prepare(JoplinSDK* client, voxgig_value* fetchargs, PNError** err)`

Prepare a fetch definition without sending. Returns the fetchdef and sets
`*err` on failure.


---

## Folder

```c
Entity* folder = joplin_folder(client, NULL);
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `created_time` | `int64_t` | No | When the folder was created. |
| `id` | `char*` | No |  |
| `is_shared` | `int64_t` | No |  |
| `parent_id` | `char*` | No | ID of the parent notebook, empty for a top-level notebook. |
| `title` | `char*` | No | The folder title. |
| `updated_time` | `int64_t` | No | When the folder was last updated. |
| `user_created_time` | `int64_t` | No | When the folder was created. |
| `user_updated_time` | `int64_t` | No | When the folder was last updated. |

### Operations

#### `Entity** vt->list(Entity* e, voxgig_value* reqmatch, voxgig_value* ctrl, PNError** err)`

List entities matching the given criteria. The match is optional — pass `NULL` to list all records. Returns a `NULL`-terminated array of entities, one per record, or `NULL` with `*err` set on failure.

```c
Entity* folder = joplin_folder(client, NULL);
Entity** results = folder->vt->list(folder, NULL, NULL, &err);
for (size_t i = 0; results && results[i]; i++) {
    printf("%s\n", voxgig_to_json(results[i]->vt->data(results[i], NULL)));
}
```

#### `Entity* vt->load(Entity* e, voxgig_value* reqmatch, voxgig_value* ctrl, PNError** err)`

Load a single entity matching the given criteria. Returns the entity, whose record `vt->data` reads, or `NULL` with `*err` set on failure.

```c
Entity* folder = joplin_folder(client, NULL);
Entity* result = folder->vt->load(folder, cmap(1, "id", v_str("folder_id")), NULL, &err);
if (result) {
    printf("%s\n", voxgig_to_json(result->vt->data(result, NULL)));
}
```

#### `Entity* vt->create(Entity* e, voxgig_value* reqdata, voxgig_value* ctrl, PNError** err)`

Create a new entity with the given data. Returns the created entity, or `NULL` with `*err` set on failure.

```c
Entity* folder = joplin_folder(client, NULL);
Entity* result = folder->vt->create(folder, NULL, NULL, &err);
```

#### `Entity* vt->update(Entity* e, voxgig_value* reqdata, voxgig_value* ctrl, PNError** err)`

Update an existing entity. The data must include the entity `id`. Returns the updated entity, or `NULL` with `*err` set on failure.

```c
Entity* folder = joplin_folder(client, NULL);
Entity* result = folder->vt->update(folder, cmap(1, "id", v_str("folder_id")), NULL, &err);
```

#### `Entity* vt->remove(Entity* e, voxgig_value* reqmatch, voxgig_value* ctrl, PNError** err)`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, or `NULL` with `*err` set on failure.

```c
Entity* folder = joplin_folder(client, NULL);
Entity* result = folder->vt->remove(folder, cmap(1, "id", v_str("folder_id")), NULL, &err);
if (result) {
    printf("%s\n", voxgig_to_json(result->vt->data(result, NULL)));
}
```

### Common Methods

#### `voxgig_value* vt->data(Entity* e, voxgig_value* args)`

Get the entity data. Pass a map to set it.

#### `voxgig_value* vt->matchv(Entity* e, voxgig_value* args)`

Get the entity match criteria. Pass a map to set it.

#### `Entity* vt->make(Entity* e)`

Create a new `Folder` entity instance with the same options.

#### `const char* vt->get_name(Entity* e)`

Return the entity name.


---

## Note

```c
Entity* note = joplin_note(client, NULL);
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `altitude` | `double` | No |  |
| `author` | `char*` | No |  |
| `body` | `char*` | No | The note body, in Markdown. |
| `created_time` | `int64_t` | No | When the note was created. |
| `id` | `char*` | No |  |
| `is_conflict` | `int64_t` | No | Tells whether the note is a conflict or not. |
| `is_todo` | `int64_t` | No | Tells whether this note is a to-do or not. |
| `latitude` | `double` | No |  |
| `longitude` | `double` | No |  |
| `markup_language` | `int64_t` | No | 1 for Markdown, 2 for HTML. |
| `parent_id` | `char*` | No | ID of the notebook that contains this note. |
| `source_url` | `char*` | No | The full URL where the note comes from. |
| `title` | `char*` | No | The note title. |
| `todo_completed` | `int64_t` | No | When the to-do was completed. |
| `todo_due` | `int64_t` | No | When the to-do is due. |
| `updated_time` | `int64_t` | No | When the note was last updated. |
| `user_created_time` | `int64_t` | No | When the note was created. |
| `user_updated_time` | `int64_t` | No | When the note was last updated. |

### Operations

#### `Entity** vt->list(Entity* e, voxgig_value* reqmatch, voxgig_value* ctrl, PNError** err)`

List entities matching the given criteria. The match is optional — pass `NULL` to list all records. Returns a `NULL`-terminated array of entities, one per record, or `NULL` with `*err` set on failure.

```c
Entity* note = joplin_note(client, NULL);
Entity** results = note->vt->list(note, NULL, NULL, &err);
for (size_t i = 0; results && results[i]; i++) {
    printf("%s\n", voxgig_to_json(results[i]->vt->data(results[i], NULL)));
}
```

#### `Entity* vt->load(Entity* e, voxgig_value* reqmatch, voxgig_value* ctrl, PNError** err)`

Load a single entity matching the given criteria. Returns the entity, whose record `vt->data` reads, or `NULL` with `*err` set on failure.

```c
Entity* note = joplin_note(client, NULL);
Entity* result = note->vt->load(note, cmap(1, "id", v_str("note_id")), NULL, &err);
if (result) {
    printf("%s\n", voxgig_to_json(result->vt->data(result, NULL)));
}
```

#### `Entity* vt->create(Entity* e, voxgig_value* reqdata, voxgig_value* ctrl, PNError** err)`

Create a new entity with the given data. Returns the created entity, or `NULL` with `*err` set on failure.

```c
Entity* note = joplin_note(client, NULL);
Entity* result = note->vt->create(note, NULL, NULL, &err);
```

#### `Entity* vt->update(Entity* e, voxgig_value* reqdata, voxgig_value* ctrl, PNError** err)`

Update an existing entity. The data must include the entity `id`. Returns the updated entity, or `NULL` with `*err` set on failure.

```c
Entity* note = joplin_note(client, NULL);
Entity* result = note->vt->update(note, cmap(1, "id", v_str("note_id")), NULL, &err);
```

#### `Entity* vt->remove(Entity* e, voxgig_value* reqmatch, voxgig_value* ctrl, PNError** err)`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, or `NULL` with `*err` set on failure.

```c
Entity* note = joplin_note(client, NULL);
Entity* result = note->vt->remove(note, cmap(1, "id", v_str("note_id")), NULL, &err);
if (result) {
    printf("%s\n", voxgig_to_json(result->vt->data(result, NULL)));
}
```

### Common Methods

#### `voxgig_value* vt->data(Entity* e, voxgig_value* args)`

Get the entity data. Pass a map to set it.

#### `voxgig_value* vt->matchv(Entity* e, voxgig_value* args)`

Get the entity match criteria. Pass a map to set it.

#### `Entity* vt->make(Entity* e)`

Create a new `Note` entity instance with the same options.

#### `const char* vt->get_name(Entity* e)`

Return the entity name.


---

## Tag

```c
Entity* tag = joplin_tag(client, NULL);
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `created_time` | `int64_t` | No | When the tag was created. |
| `id` | `char*` | No |  |
| `title` | `char*` | No | The tag title. |
| `updated_time` | `int64_t` | No | When the tag was last updated. |
| `user_created_time` | `int64_t` | No | When the tag was created. |
| `user_updated_time` | `int64_t` | No | When the tag was last updated. |

### Operations

#### `Entity** vt->list(Entity* e, voxgig_value* reqmatch, voxgig_value* ctrl, PNError** err)`

List entities matching the given criteria. The match is optional — pass `NULL` to list all records. Returns a `NULL`-terminated array of entities, one per record, or `NULL` with `*err` set on failure.

```c
Entity* tag = joplin_tag(client, NULL);
Entity** results = tag->vt->list(tag, NULL, NULL, &err);
for (size_t i = 0; results && results[i]; i++) {
    printf("%s\n", voxgig_to_json(results[i]->vt->data(results[i], NULL)));
}
```

#### `Entity* vt->load(Entity* e, voxgig_value* reqmatch, voxgig_value* ctrl, PNError** err)`

Load a single entity matching the given criteria. Returns the entity, whose record `vt->data` reads, or `NULL` with `*err` set on failure.

```c
Entity* tag = joplin_tag(client, NULL);
Entity* result = tag->vt->load(tag, cmap(1, "id", v_str("tag_id")), NULL, &err);
if (result) {
    printf("%s\n", voxgig_to_json(result->vt->data(result, NULL)));
}
```

#### `Entity* vt->create(Entity* e, voxgig_value* reqdata, voxgig_value* ctrl, PNError** err)`

Create a new entity with the given data. Returns the created entity, or `NULL` with `*err` set on failure.

```c
Entity* tag = joplin_tag(client, NULL);
Entity* result = tag->vt->create(tag, NULL, NULL, &err);
```

#### `Entity* vt->update(Entity* e, voxgig_value* reqdata, voxgig_value* ctrl, PNError** err)`

Update an existing entity. The data must include the entity `id`. Returns the updated entity, or `NULL` with `*err` set on failure.

```c
Entity* tag = joplin_tag(client, NULL);
Entity* result = tag->vt->update(tag, cmap(1, "id", v_str("tag_id")), NULL, &err);
```

#### `Entity* vt->remove(Entity* e, voxgig_value* reqmatch, voxgig_value* ctrl, PNError** err)`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, or `NULL` with `*err` set on failure.

```c
Entity* tag = joplin_tag(client, NULL);
Entity* result = tag->vt->remove(tag, cmap(1, "id", v_str("tag_id")), NULL, &err);
if (result) {
    printf("%s\n", voxgig_to_json(result->vt->data(result, NULL)));
}
```

### Common Methods

#### `voxgig_value* vt->data(Entity* e, voxgig_value* args)`

Get the entity data. Pass a map to set it.

#### `voxgig_value* vt->matchv(Entity* e, voxgig_value* args)`

Get the entity match criteria. Pass a map to set it.

#### `Entity* vt->make(Entity* e)`

Create a new `Tag` entity instance with the same options.

#### `const char* vt->get_name(Entity* e)`

Return the entity name.


---

## Features

| Feature | Version | Description |
| --- | --- | --- |
| `debug` | 0.0.1 | Debug capture |
| `idempotency` | 0.0.1 | Idempotency |
| `metrics` | 0.0.1 | Metrics |
| `paging` | 0.0.1 | Paging |
| `ratelimit` | 0.0.1 | Rate limiting |
| `retry` | 0.0.1 | Retry |
| `station` | 0.0.1 | Station control surface binding for outbound integrations |
| `test` | 0.0.1 | Test transport |
| `timeout` | 0.0.1 | Timeout |


Features are activated via the `feature` option:

```c
PNError* err = NULL;
JoplinSDK* client = joplin_sdk_new(cmap(1,
    "feature", cmap(9,
        "debug", cmap(1, "active", v_bool(true)),
        "idempotency", cmap(1, "active", v_bool(true)),
        "metrics", cmap(1, "active", v_bool(true)),
        "paging", cmap(1, "active", v_bool(true)),
        "ratelimit", cmap(1, "active", v_bool(true)),
        "retry", cmap(1, "active", v_bool(true)),
        "station", cmap(1, "active", v_bool(true)),
        "test", cmap(1, "active", v_bool(true)),
        "timeout", cmap(1, "active", v_bool(true)))
), &err);
```


### Configuring features

Each feature is inactive until switched on, and an SDK with no feature
configured does no feature work at all.
Every option below keeps its default unless you name it.

The array form of `feature` is significant: several features wrap the
transport, and the order you list them in is the order they nest.

#### Ordering

`ratelimit`, `retry`, `station`, `timeout` wrap the transport. Each
wraps whatever is already installed, so **activation order is nesting order**:
a feature activated later sits OUTSIDE one activated earlier, and sees the call
first.

That decides behaviour, not just sequence: a feature that short-circuits the
call stops every feature nested inside it from
ever seeing that call.

`debug`, `idempotency`, `metrics`, `paging` attach to pipeline hooks
rather than the transport, so their order does not affect what they observe.

#### `debug`

Debug capture.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |
| `max` | `100` |
| `redact` | `['authorization', 'cookie', 'set-cookie', 'api-key', 'apikey', 'x-api-key', 'idempotency-key']` |

| Option | Type |
|---|---|
| `now` | function |
| `onEntry` | function |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.debug.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Attaches to pipeline hooks, not the transport, so activation order does
  not change what it observes.
- Inactive by default: leaving it out costs nothing at runtime.

#### `idempotency`

Idempotency.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |
| `header` | `'Idempotency-Key'` |
| `methods` | `['POST', 'PUT', 'PATCH', 'DELETE']` |
| `ops` | `['create', 'update', 'remove']` |

| Option | Type |
|---|---|
| `keygen` | function |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.idempotency.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Attaches to pipeline hooks, not the transport, so activation order does
  not change what it observes.
- Inactive by default: leaving it out costs nothing at runtime.

#### `metrics`

Metrics.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |

| Option | Type |
|---|---|
| `now` | function |
| `sink` | function |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.metrics.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Attaches to pipeline hooks, not the transport, so activation order does
  not change what it observes.
- Inactive by default: leaving it out costs nothing at runtime.

#### `paging`

Paging.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |
| `afterVar` | `'after'` |
| `cursorParam` | `'cursor'` |
| `firstVar` | `'first'` |
| `limitParam` | `'limit'` |
| `next` | `'auto'` |
| `pageParam` | `'page'` |
| `startPage` | `1` |

| Option | Type |
|---|---|
| `limit` | number |
| `ops` | list |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.paging.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Attaches to pipeline hooks, not the transport, so activation order does
  not change what it observes.
- Inactive by default: leaving it out costs nothing at runtime.

#### `ratelimit`

Rate limiting.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |
| `rate` | `5` |

| Option | Type |
|---|---|
| `burst` | number |
| `now` | function |
| `sleep` | function |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.ratelimit.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Wraps the transport: its place in the activation order decides what it
  sees. See [Ordering](#ordering) above.
- Inactive by default: leaving it out costs nothing at runtime.

#### `retry`

Retry.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |
| `factor` | `2` |
| `maxDelay` | `2000` |
| `minDelay` | `50` |
| `retries` | `2` |
| `statuses` | `[408, 425, 429, 500, 502, 503, 504]` |

| Option | Type |
|---|---|
| `jitter` | boolean |
| `sleep` | function |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.retry.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Wraps the transport: its place in the activation order decides what it
  sees. See [Ordering](#ordering) above.
- Inactive by default: leaving it out costs nothing at runtime.

#### `station`

Station control surface binding for outbound integrations.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |
| `capture` | `'meta'` |
| `fromEnv` | `true` |
| `instance` | `''` |
| `profile` | `''` |
| `register` | `true` |
| `secret` | `''` |
| `url` | `''` |

| Option | Type |
|---|---|
| `as` | string |
| `calleropts` | map |
| `station` | any |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.station.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Wraps the transport: its place in the activation order decides what it
  sees. See [Ordering](#ordering) above.
- Also attaches to pipeline hooks.
- Inactive by default: leaving it out costs nothing at runtime.

#### `test`

Test transport.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |

| Option | Type |
|---|---|
| `entity` | map |
| `net` | map |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.test.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Installs the BASE transport that the wrapping features wrap, so it must be
  activated before them.
- Also attaches to pipeline hooks.
- Inactive by default: leaving it out costs nothing at runtime.

#### `timeout`

Timeout.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |
| `ms` | `30000` |

| Option | Type |
|---|---|
| `clearTimer` | function |
| `now` | function |
| `setTimer` | function |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.timeout.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Wraps the transport: its place in the activation order decides what it
  sees. See [Ordering](#ordering) above.
- Inactive by default: leaving it out costs nothing at runtime.

