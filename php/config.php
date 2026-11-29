<?php
declare(strict_types=1);

// Joplin SDK configuration

class JoplinConfig
{
    /** @var array<string,mixed>|null */
    private static ?array $shared_config = null;

    /**
     * Return the process-wide config, built once on first use. The SDK reads
     * the config on every request and never writes to it, so one instance is
     * shared by every client rather than rebuilt per client.
     *
     * PHP arrays are copy-on-write, so callers that do mutate the result get
     * their own copy and cannot disturb the shared one.
     */
    public static function shared_config(): array
    {
        if (self::$shared_config === null) {
            self::$shared_config = self::make_config();
        }
        return self::$shared_config;
    }

    /**
     * Build a fresh, fully materialised config array. Every call rebuilds the
     * whole structure, so prefer shared_config unless you need a private copy.
     */
    public static function make_config(): array
    {
        return [
            "main" => [
                "name" => "Joplin",
                "slug" => "joplin",
                "version" => "0.0.1",
                "target" => "php",
            ],
            "feature" => [
                "debug" => [
          'options' => [
            'active' => false,
            'max' => 100,
            'redact' => [
              'authorization',
              'cookie',
              'set-cookie',
              'api-key',
              'apikey',
              'x-api-key',
              'idempotency-key',
            ],
          ],
          'optspec' => [
            'now' => '`$FUNCTION`',
            'onEntry' => '`$FUNCTION`',
          ],
          'strict' => true,
          'transport' => 'none',
        ],
                "idempotency" => [
          'options' => [
            'active' => false,
            'header' => 'Idempotency-Key',
            'methods' => [
              'POST',
              'PUT',
              'PATCH',
              'DELETE',
            ],
            'ops' => [
              'create',
              'update',
              'remove',
            ],
          ],
          'optspec' => [
            'keygen' => '`$FUNCTION`',
          ],
          'strict' => true,
          'transport' => 'none',
        ],
                "metrics" => [
          'options' => [
            'active' => false,
          ],
          'optspec' => [
            'now' => '`$FUNCTION`',
            'sink' => '`$FUNCTION`',
          ],
          'strict' => true,
          'transport' => 'none',
        ],
                "paging" => [
          'options' => [
            'active' => false,
            'afterVar' => 'after',
            'cursorParam' => 'cursor',
            'firstVar' => 'first',
            'limitParam' => 'limit',
            'next' => 'auto',
            'pageParam' => 'page',
            'startPage' => 1,
          ],
          'optspec' => [
            'limit' => '`$NUMBER`',
            'ops' => '`$LIST`',
          ],
          'strict' => true,
          'transport' => 'none',
        ],
                "ratelimit" => [
          'options' => [
            'active' => false,
            'rate' => 5,
          ],
          'optspec' => [
            'burst' => '`$NUMBER`',
            'now' => '`$FUNCTION`',
            'sleep' => '`$FUNCTION`',
          ],
          'strict' => true,
          'transport' => 'wrap',
        ],
                "retry" => [
          'options' => [
            'active' => false,
            'factor' => 2,
            'maxDelay' => 2000,
            'minDelay' => 50,
            'retries' => 2,
            'statuses' => [
              408,
              425,
              429,
              500,
              502,
              503,
              504,
            ],
          ],
          'optspec' => [
            'jitter' => '`$BOOLEAN`',
            'sleep' => '`$FUNCTION`',
          ],
          'strict' => true,
          'transport' => 'wrap',
        ],
                "station" => [
          'options' => [
            'active' => false,
            'capture' => 'meta',
            'fromEnv' => true,
            'instance' => '',
            'profile' => '',
            'register' => true,
            'secret' => '',
            'url' => '',
          ],
          'optspec' => [
            'as' => '`$STRING`',
            'calleropts' => '`$MAP`',
            'station' => '`$ANY`',
          ],
          'strict' => true,
          'transport' => 'wrap',
        ],
                "test" => [
          'options' => [
            'active' => false,
          ],
          'optspec' => [
            'entity' => '`$MAP`',
            'net' => '`$MAP`',
          ],
          'strict' => true,
          'transport' => 'base',
        ],
                "timeout" => [
          'options' => [
            'active' => false,
            'ms' => 30000,
          ],
          'optspec' => [
            'clearTimer' => '`$FUNCTION`',
            'now' => '`$FUNCTION`',
            'setTimer' => '`$FUNCTION`',
          ],
          'strict' => true,
          'transport' => 'wrap',
        ],
            ],
            "options" => [
                "base" => "http://localhost:41184",
                "auth" => [
                    "prefix" => "",
                    "in" => "query",
                    "name" => "token",
                ],
                "headers" => [
          'content-type' => 'application/json',
        ],
                "entity" => [
                    "folder" => (object)[],
                    "note" => (object)[],
                    "tag" => (object)[],
                ],
            ],
            "entity" => [
        'folder' => [
          'fields' => [
            [
              'name' => 'created_time',
              'title' => 'Created Time',
              'type' => '`$INTEGER`',
              'short' => 'When the folder was created.',
            ],
            [
              'name' => 'id',
              'title' => 'Id',
              'type' => '`$STRING`',
            ],
            [
              'name' => 'is_shared',
              'title' => 'Is Shared',
              'type' => '`$INTEGER`',
            ],
            [
              'name' => 'parent_id',
              'title' => 'Parent Id',
              'type' => '`$STRING`',
              'short' => 'ID of the parent notebook, empty for a top-level notebook.',
            ],
            [
              'name' => 'title',
              'title' => 'Title',
              'type' => '`$STRING`',
              'short' => 'The folder title.',
            ],
            [
              'name' => 'updated_time',
              'title' => 'Updated Time',
              'type' => '`$INTEGER`',
              'short' => 'When the folder was last updated.',
            ],
            [
              'name' => 'user_created_time',
              'title' => 'User Created Time',
              'type' => '`$INTEGER`',
              'short' => 'When the folder was created.',
            ],
            [
              'name' => 'user_updated_time',
              'title' => 'User Updated Time',
              'type' => '`$INTEGER`',
              'short' => 'When the folder was last updated.',
            ],
          ],
          'id' => [
            'field' => 'id',
            'name' => 'id',
          ],
          'name' => 'folder',
          'op' => [
            'create' => [
              'input' => 'data',
              'name' => 'create',
              'points' => [
                [
                  'kind' => 'http',
                  'method' => 'POST',
                  'orig' => '/folders',
                  'segments' => [
                    [
                      'lit' => 'folders',
                    ],
                  ],
                  'parts' => [
                    'folders',
                  ],
                  'rename' => [],
                  'transform' => [
                    'req' => '`reqdata`',
                    'res' => '`body`',
                  ],
                  'args' => [],
                  'select' => [],
                  'response' => [
                    'kind' => 'json',
                    'media' => 'application/json',
                  ],
                ],
              ],
            ],
            'list' => [
              'input' => 'data',
              'name' => 'list',
              'points' => [
                [
                  'kind' => 'http',
                  'method' => 'GET',
                  'orig' => '/folders/{id}/notes',
                  'segments' => [
                    [
                      'lit' => 'folders',
                    ],
                    [
                      'var' => 'id',
                    ],
                    [
                      'lit' => 'notes',
                    ],
                  ],
                  'parts' => [
                    'folders',
                    '{id}',
                    'notes',
                  ],
                  'rename' => [],
                  'transform' => [
                    'page' => [
                      'more' => '`body.has_more`',
                    ],
                    'req' => '`reqdata`',
                    'res' => '`body.items`',
                  ],
                  'args' => [
                    'params' => [
                      [
                        'name' => 'id',
                        'orig' => 'id',
                        'type' => '`$STRING`',
                        'kind' => 'param',
                        'reqd' => true,
                      ],
                    ],
                    'query' => [
                      [
                        'name' => 'field',
                        'orig' => 'fields',
                        'type' => '`$STRING`',
                        'kind' => 'query',
                      ],
                    ],
                  ],
                  'select' => [
                    '$action' => 'note',
                    'exist' => [
                      'id',
                    ],
                  ],
                  'response' => [
                    'kind' => 'json',
                    'media' => 'application/json',
                  ],
                ],
                [
                  'kind' => 'http',
                  'method' => 'GET',
                  'orig' => '/folders',
                  'segments' => [
                    [
                      'lit' => 'folders',
                    ],
                  ],
                  'parts' => [
                    'folders',
                  ],
                  'rename' => [],
                  'transform' => [
                    'page' => [
                      'more' => '`body.has_more`',
                    ],
                    'req' => '`reqdata`',
                    'res' => '`body.items`',
                  ],
                  'args' => [
                    'query' => [
                      [
                        'name' => 'field',
                        'orig' => 'fields',
                        'type' => '`$STRING`',
                        'kind' => 'query',
                      ],
                      [
                        'name' => 'order_by',
                        'orig' => 'order_by',
                        'type' => '`$STRING`',
                        'kind' => 'query',
                      ],
                      [
                        'name' => 'order_dir',
                        'orig' => 'order_dir',
                        'type' => '`$STRING`',
                        'kind' => 'query',
                      ],
                      [
                        'name' => 'page',
                        'orig' => 'page',
                        'type' => '`$INTEGER`',
                        'kind' => 'query',
                        'example' => 1,
                      ],
                    ],
                  ],
                  'select' => [],
                  'response' => [
                    'kind' => 'json',
                    'media' => 'application/json',
                  ],
                ],
              ],
            ],
            'load' => [
              'input' => 'data',
              'name' => 'load',
              'points' => [
                [
                  'kind' => 'http',
                  'method' => 'GET',
                  'orig' => '/folders/{id}',
                  'segments' => [
                    [
                      'lit' => 'folders',
                    ],
                    [
                      'var' => 'id',
                    ],
                  ],
                  'parts' => [
                    'folders',
                    '{id}',
                  ],
                  'rename' => [],
                  'transform' => [
                    'req' => '`reqdata`',
                    'res' => '`body`',
                  ],
                  'args' => [
                    'params' => [
                      [
                        'name' => 'id',
                        'orig' => 'id',
                        'type' => '`$STRING`',
                        'kind' => 'param',
                        'reqd' => true,
                      ],
                    ],
                    'query' => [
                      [
                        'name' => 'field',
                        'orig' => 'fields',
                        'type' => '`$STRING`',
                        'kind' => 'query',
                      ],
                    ],
                  ],
                  'select' => [
                    'exist' => [
                      'id',
                    ],
                  ],
                  'response' => [
                    'kind' => 'json',
                    'media' => 'application/json',
                  ],
                ],
              ],
            ],
            'remove' => [
              'input' => 'data',
              'name' => 'remove',
              'points' => [
                [
                  'kind' => 'http',
                  'method' => 'DELETE',
                  'orig' => '/folders/{id}',
                  'segments' => [
                    [
                      'lit' => 'folders',
                    ],
                    [
                      'var' => 'id',
                    ],
                  ],
                  'parts' => [
                    'folders',
                    '{id}',
                  ],
                  'rename' => [],
                  'transform' => [
                    'req' => '`reqdata`',
                    'res' => '`body`',
                  ],
                  'args' => [
                    'params' => [
                      [
                        'name' => 'id',
                        'orig' => 'id',
                        'type' => '`$STRING`',
                        'kind' => 'param',
                        'reqd' => true,
                      ],
                    ],
                  ],
                  'select' => [
                    'exist' => [
                      'id',
                    ],
                  ],
                ],
              ],
            ],
            'update' => [
              'input' => 'data',
              'name' => 'update',
              'points' => [
                [
                  'kind' => 'http',
                  'method' => 'PUT',
                  'orig' => '/folders/{id}',
                  'segments' => [
                    [
                      'lit' => 'folders',
                    ],
                    [
                      'var' => 'id',
                    ],
                  ],
                  'parts' => [
                    'folders',
                    '{id}',
                  ],
                  'rename' => [],
                  'transform' => [
                    'req' => '`reqdata`',
                    'res' => '`body`',
                  ],
                  'args' => [
                    'params' => [
                      [
                        'name' => 'id',
                        'orig' => 'id',
                        'type' => '`$STRING`',
                        'kind' => 'param',
                        'reqd' => true,
                      ],
                    ],
                  ],
                  'select' => [
                    'exist' => [
                      'id',
                    ],
                  ],
                  'response' => [
                    'kind' => 'json',
                    'media' => 'application/json',
                  ],
                ],
              ],
            ],
          ],
          'relations' => [
            'ancestors' => [],
          ],
        ],
        'note' => [
          'fields' => [
            [
              'name' => 'altitude',
              'title' => 'Altitude',
              'type' => '`$NUMBER`',
            ],
            [
              'name' => 'author',
              'title' => 'Author',
              'type' => '`$STRING`',
            ],
            [
              'name' => 'body',
              'title' => 'Body',
              'type' => '`$STRING`',
              'short' => 'The note body, in Markdown.',
            ],
            [
              'name' => 'created_time',
              'title' => 'Created Time',
              'type' => '`$INTEGER`',
              'short' => 'When the note was created.',
            ],
            [
              'name' => 'id',
              'title' => 'Id',
              'type' => '`$STRING`',
            ],
            [
              'name' => 'is_conflict',
              'title' => 'Is Conflict',
              'type' => '`$INTEGER`',
              'short' => 'Tells whether the note is a conflict or not.',
            ],
            [
              'name' => 'is_todo',
              'title' => 'Is Todo',
              'type' => '`$INTEGER`',
              'short' => 'Tells whether this note is a to-do or not.',
            ],
            [
              'name' => 'latitude',
              'title' => 'Latitude',
              'type' => '`$NUMBER`',
            ],
            [
              'name' => 'longitude',
              'title' => 'Longitude',
              'type' => '`$NUMBER`',
            ],
            [
              'name' => 'markup_language',
              'title' => 'Markup Language',
              'type' => '`$INTEGER`',
              'short' => '1 for Markdown, 2 for HTML.',
            ],
            [
              'name' => 'parent_id',
              'title' => 'Parent Id',
              'type' => '`$STRING`',
              'short' => 'ID of the notebook that contains this note.',
            ],
            [
              'name' => 'source_url',
              'title' => 'Source Url',
              'type' => '`$STRING`',
              'short' => 'The full URL where the note comes from.',
            ],
            [
              'name' => 'title',
              'title' => 'Title',
              'type' => '`$STRING`',
              'short' => 'The note title.',
            ],
            [
              'name' => 'todo_completed',
              'title' => 'Todo Completed',
              'type' => '`$INTEGER`',
              'short' => 'When the to-do was completed.',
            ],
            [
              'name' => 'todo_due',
              'title' => 'Todo Due',
              'type' => '`$INTEGER`',
              'short' => 'When the to-do is due.',
            ],
            [
              'name' => 'updated_time',
              'title' => 'Updated Time',
              'type' => '`$INTEGER`',
              'short' => 'When the note was last updated.',
            ],
            [
              'name' => 'user_created_time',
              'title' => 'User Created Time',
              'type' => '`$INTEGER`',
              'short' => 'When the note was created.',
            ],
            [
              'name' => 'user_updated_time',
              'title' => 'User Updated Time',
              'type' => '`$INTEGER`',
              'short' => 'When the note was last updated.',
            ],
          ],
          'id' => [
            'field' => 'id',
            'name' => 'id',
          ],
          'name' => 'note',
          'op' => [
            'create' => [
              'input' => 'data',
              'name' => 'create',
              'points' => [
                [
                  'kind' => 'http',
                  'method' => 'POST',
                  'orig' => '/notes',
                  'segments' => [
                    [
                      'lit' => 'notes',
                    ],
                  ],
                  'parts' => [
                    'notes',
                  ],
                  'rename' => [],
                  'transform' => [
                    'req' => '`reqdata`',
                    'res' => '`body`',
                  ],
                  'args' => [],
                  'select' => [],
                  'response' => [
                    'kind' => 'json',
                    'media' => 'application/json',
                  ],
                ],
              ],
            ],
            'list' => [
              'input' => 'data',
              'name' => 'list',
              'points' => [
                [
                  'kind' => 'http',
                  'method' => 'GET',
                  'orig' => '/notes/{id}/tags',
                  'segments' => [
                    [
                      'lit' => 'notes',
                    ],
                    [
                      'var' => 'id',
                    ],
                    [
                      'lit' => 'tags',
                    ],
                  ],
                  'parts' => [
                    'notes',
                    '{id}',
                    'tags',
                  ],
                  'rename' => [],
                  'transform' => [
                    'page' => [
                      'more' => '`body.has_more`',
                    ],
                    'req' => '`reqdata`',
                    'res' => '`body.items`',
                  ],
                  'args' => [
                    'params' => [
                      [
                        'name' => 'id',
                        'orig' => 'id',
                        'type' => '`$STRING`',
                        'kind' => 'param',
                        'reqd' => true,
                      ],
                    ],
                    'query' => [
                      [
                        'name' => 'field',
                        'orig' => 'fields',
                        'type' => '`$STRING`',
                        'kind' => 'query',
                      ],
                    ],
                  ],
                  'select' => [
                    '$action' => 'tag',
                    'exist' => [
                      'id',
                    ],
                  ],
                  'response' => [
                    'kind' => 'json',
                    'media' => 'application/json',
                  ],
                ],
                [
                  'kind' => 'http',
                  'method' => 'GET',
                  'orig' => '/notes',
                  'segments' => [
                    [
                      'lit' => 'notes',
                    ],
                  ],
                  'parts' => [
                    'notes',
                  ],
                  'rename' => [],
                  'transform' => [
                    'page' => [
                      'more' => '`body.has_more`',
                    ],
                    'req' => '`reqdata`',
                    'res' => '`body.items`',
                  ],
                  'args' => [
                    'query' => [
                      [
                        'name' => 'field',
                        'orig' => 'fields',
                        'type' => '`$STRING`',
                        'kind' => 'query',
                      ],
                      [
                        'name' => 'order_by',
                        'orig' => 'order_by',
                        'type' => '`$STRING`',
                        'kind' => 'query',
                      ],
                      [
                        'name' => 'order_dir',
                        'orig' => 'order_dir',
                        'type' => '`$STRING`',
                        'kind' => 'query',
                      ],
                      [
                        'name' => 'page',
                        'orig' => 'page',
                        'type' => '`$INTEGER`',
                        'kind' => 'query',
                        'example' => 1,
                      ],
                    ],
                  ],
                  'select' => [],
                  'response' => [
                    'kind' => 'json',
                    'media' => 'application/json',
                  ],
                ],
              ],
            ],
            'load' => [
              'input' => 'data',
              'name' => 'load',
              'points' => [
                [
                  'kind' => 'http',
                  'method' => 'GET',
                  'orig' => '/notes/{id}',
                  'segments' => [
                    [
                      'lit' => 'notes',
                    ],
                    [
                      'var' => 'id',
                    ],
                  ],
                  'parts' => [
                    'notes',
                    '{id}',
                  ],
                  'rename' => [],
                  'transform' => [
                    'req' => '`reqdata`',
                    'res' => '`body`',
                  ],
                  'args' => [
                    'params' => [
                      [
                        'name' => 'id',
                        'orig' => 'id',
                        'type' => '`$STRING`',
                        'kind' => 'param',
                        'reqd' => true,
                      ],
                    ],
                    'query' => [
                      [
                        'name' => 'field',
                        'orig' => 'fields',
                        'type' => '`$STRING`',
                        'kind' => 'query',
                      ],
                    ],
                  ],
                  'select' => [
                    'exist' => [
                      'id',
                    ],
                  ],
                  'response' => [
                    'kind' => 'json',
                    'media' => 'application/json',
                  ],
                ],
              ],
            ],
            'remove' => [
              'input' => 'data',
              'name' => 'remove',
              'points' => [
                [
                  'kind' => 'http',
                  'method' => 'DELETE',
                  'orig' => '/notes/{id}',
                  'segments' => [
                    [
                      'lit' => 'notes',
                    ],
                    [
                      'var' => 'id',
                    ],
                  ],
                  'parts' => [
                    'notes',
                    '{id}',
                  ],
                  'rename' => [],
                  'transform' => [
                    'req' => '`reqdata`',
                    'res' => '`body`',
                  ],
                  'args' => [
                    'params' => [
                      [
                        'name' => 'id',
                        'orig' => 'id',
                        'type' => '`$STRING`',
                        'kind' => 'param',
                        'reqd' => true,
                      ],
                    ],
                  ],
                  'select' => [
                    'exist' => [
                      'id',
                    ],
                  ],
                ],
              ],
            ],
            'update' => [
              'input' => 'data',
              'name' => 'update',
              'points' => [
                [
                  'kind' => 'http',
                  'method' => 'PUT',
                  'orig' => '/notes/{id}',
                  'segments' => [
                    [
                      'lit' => 'notes',
                    ],
                    [
                      'var' => 'id',
                    ],
                  ],
                  'parts' => [
                    'notes',
                    '{id}',
                  ],
                  'rename' => [],
                  'transform' => [
                    'req' => '`reqdata`',
                    'res' => '`body`',
                  ],
                  'args' => [
                    'params' => [
                      [
                        'name' => 'id',
                        'orig' => 'id',
                        'type' => '`$STRING`',
                        'kind' => 'param',
                        'reqd' => true,
                      ],
                    ],
                  ],
                  'select' => [
                    'exist' => [
                      'id',
                    ],
                  ],
                  'response' => [
                    'kind' => 'json',
                    'media' => 'application/json',
                  ],
                ],
              ],
            ],
          ],
          'relations' => [
            'ancestors' => [],
          ],
        ],
        'tag' => [
          'fields' => [
            [
              'name' => 'created_time',
              'title' => 'Created Time',
              'type' => '`$INTEGER`',
              'short' => 'When the tag was created.',
            ],
            [
              'name' => 'id',
              'title' => 'Id',
              'type' => '`$STRING`',
            ],
            [
              'name' => 'title',
              'title' => 'Title',
              'type' => '`$STRING`',
              'short' => 'The tag title.',
            ],
            [
              'name' => 'updated_time',
              'title' => 'Updated Time',
              'type' => '`$INTEGER`',
              'short' => 'When the tag was last updated.',
            ],
            [
              'name' => 'user_created_time',
              'title' => 'User Created Time',
              'type' => '`$INTEGER`',
              'short' => 'When the tag was created.',
            ],
            [
              'name' => 'user_updated_time',
              'title' => 'User Updated Time',
              'type' => '`$INTEGER`',
              'short' => 'When the tag was last updated.',
            ],
          ],
          'id' => [
            'field' => 'id',
            'name' => 'id',
          ],
          'name' => 'tag',
          'op' => [
            'create' => [
              'input' => 'data',
              'name' => 'create',
              'points' => [
                [
                  'kind' => 'http',
                  'method' => 'POST',
                  'orig' => '/tags',
                  'segments' => [
                    [
                      'lit' => 'tags',
                    ],
                  ],
                  'parts' => [
                    'tags',
                  ],
                  'rename' => [],
                  'transform' => [
                    'req' => '`reqdata`',
                    'res' => '`body`',
                  ],
                  'args' => [],
                  'select' => [],
                  'response' => [
                    'kind' => 'json',
                    'media' => 'application/json',
                  ],
                ],
              ],
            ],
            'list' => [
              'input' => 'data',
              'name' => 'list',
              'points' => [
                [
                  'kind' => 'http',
                  'method' => 'GET',
                  'orig' => '/tags/{id}/notes',
                  'segments' => [
                    [
                      'lit' => 'tags',
                    ],
                    [
                      'var' => 'id',
                    ],
                    [
                      'lit' => 'notes',
                    ],
                  ],
                  'parts' => [
                    'tags',
                    '{id}',
                    'notes',
                  ],
                  'rename' => [],
                  'transform' => [
                    'page' => [
                      'more' => '`body.has_more`',
                    ],
                    'req' => '`reqdata`',
                    'res' => '`body.items`',
                  ],
                  'args' => [
                    'params' => [
                      [
                        'name' => 'id',
                        'orig' => 'id',
                        'type' => '`$STRING`',
                        'kind' => 'param',
                        'reqd' => true,
                      ],
                    ],
                    'query' => [
                      [
                        'name' => 'field',
                        'orig' => 'fields',
                        'type' => '`$STRING`',
                        'kind' => 'query',
                      ],
                    ],
                  ],
                  'select' => [
                    '$action' => 'note',
                    'exist' => [
                      'id',
                    ],
                  ],
                  'response' => [
                    'kind' => 'json',
                    'media' => 'application/json',
                  ],
                ],
                [
                  'kind' => 'http',
                  'method' => 'GET',
                  'orig' => '/tags',
                  'segments' => [
                    [
                      'lit' => 'tags',
                    ],
                  ],
                  'parts' => [
                    'tags',
                  ],
                  'rename' => [],
                  'transform' => [
                    'page' => [
                      'more' => '`body.has_more`',
                    ],
                    'req' => '`reqdata`',
                    'res' => '`body.items`',
                  ],
                  'args' => [
                    'query' => [
                      [
                        'name' => 'field',
                        'orig' => 'fields',
                        'type' => '`$STRING`',
                        'kind' => 'query',
                      ],
                      [
                        'name' => 'order_by',
                        'orig' => 'order_by',
                        'type' => '`$STRING`',
                        'kind' => 'query',
                      ],
                      [
                        'name' => 'order_dir',
                        'orig' => 'order_dir',
                        'type' => '`$STRING`',
                        'kind' => 'query',
                      ],
                      [
                        'name' => 'page',
                        'orig' => 'page',
                        'type' => '`$INTEGER`',
                        'kind' => 'query',
                        'example' => 1,
                      ],
                    ],
                  ],
                  'select' => [],
                  'response' => [
                    'kind' => 'json',
                    'media' => 'application/json',
                  ],
                ],
              ],
            ],
            'load' => [
              'input' => 'data',
              'name' => 'load',
              'points' => [
                [
                  'kind' => 'http',
                  'method' => 'GET',
                  'orig' => '/tags/{id}',
                  'segments' => [
                    [
                      'lit' => 'tags',
                    ],
                    [
                      'var' => 'id',
                    ],
                  ],
                  'parts' => [
                    'tags',
                    '{id}',
                  ],
                  'rename' => [],
                  'transform' => [
                    'req' => '`reqdata`',
                    'res' => '`body`',
                  ],
                  'args' => [
                    'params' => [
                      [
                        'name' => 'id',
                        'orig' => 'id',
                        'type' => '`$STRING`',
                        'kind' => 'param',
                        'reqd' => true,
                      ],
                    ],
                    'query' => [
                      [
                        'name' => 'field',
                        'orig' => 'fields',
                        'type' => '`$STRING`',
                        'kind' => 'query',
                      ],
                    ],
                  ],
                  'select' => [
                    'exist' => [
                      'id',
                    ],
                  ],
                  'response' => [
                    'kind' => 'json',
                    'media' => 'application/json',
                  ],
                ],
              ],
            ],
            'remove' => [
              'input' => 'data',
              'name' => 'remove',
              'points' => [
                [
                  'kind' => 'http',
                  'method' => 'DELETE',
                  'orig' => '/tags/{id}',
                  'segments' => [
                    [
                      'lit' => 'tags',
                    ],
                    [
                      'var' => 'id',
                    ],
                  ],
                  'parts' => [
                    'tags',
                    '{id}',
                  ],
                  'rename' => [],
                  'transform' => [
                    'req' => '`reqdata`',
                    'res' => '`body`',
                  ],
                  'args' => [
                    'params' => [
                      [
                        'name' => 'id',
                        'orig' => 'id',
                        'type' => '`$STRING`',
                        'kind' => 'param',
                        'reqd' => true,
                      ],
                    ],
                  ],
                  'select' => [
                    'exist' => [
                      'id',
                    ],
                  ],
                ],
              ],
            ],
            'update' => [
              'input' => 'data',
              'name' => 'update',
              'points' => [
                [
                  'kind' => 'http',
                  'method' => 'PUT',
                  'orig' => '/tags/{id}',
                  'segments' => [
                    [
                      'lit' => 'tags',
                    ],
                    [
                      'var' => 'id',
                    ],
                  ],
                  'parts' => [
                    'tags',
                    '{id}',
                  ],
                  'rename' => [],
                  'transform' => [
                    'req' => '`reqdata`',
                    'res' => '`body`',
                  ],
                  'args' => [
                    'params' => [
                      [
                        'name' => 'id',
                        'orig' => 'id',
                        'type' => '`$STRING`',
                        'kind' => 'param',
                        'reqd' => true,
                      ],
                    ],
                  ],
                  'select' => [
                    'exist' => [
                      'id',
                    ],
                  ],
                  'response' => [
                    'kind' => 'json',
                    'media' => 'application/json',
                  ],
                ],
              ],
            ],
          ],
          'relations' => [
            'ancestors' => [],
          ],
        ],
      ],
        ];
    }


    public static function make_feature(string $name)
    {
        require_once __DIR__ . '/features.php';
        return JoplinFeatures::make_feature($name);
    }
}
