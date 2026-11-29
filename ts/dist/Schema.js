"use strict";
// Joplin TypeScript SDK: generated schemas. Do not edit.
//
// Generated from the model: `main.kit.optspec` and each feature's
// `config.options` for OPTSPEC; entity `fields{}.type` for ENTITYSPEC.
Object.defineProperty(exports, "__esModule", { value: true });
exports.ENTITYSPEC = exports.OPTSPEC = void 0;
const OPTSPEC = {
    "allow": {
        "method": "GET,PUT,POST,PATCH,DELETE,OPTIONS",
        "op": "create,update,patch,load,list,remove,command,direct,graphql"
    },
    "apikey": "",
    "auth": {
        "basic": false,
        "in": "",
        "name": "",
        "prefix": ""
    },
    "base": "http://localhost:8000",
    "clean": {
        "active": true,
        "hint": "0",
        "keys": "key,secret,token,password,passwd,authorization,cookie,credential,signature",
        "mask": "[redacted]",
        "min": "4",
        "values": ""
    },
    "entity": {
        "`$CHILD`": {
            "`$OPEN`": true,
            "active": false,
            "alias": {}
        }
    },
    "extend": "`$ANY`",
    "headers": {
        "`$CHILD`": "`$STRING`"
    },
    "prefix": "",
    "secret": "",
    "server": {
        "`$CHILD`": ""
    },
    "suffix": "",
    "system": {
        "fetch": "`$ANY`"
    },
    "test": {
        "active": false,
        "entity": {
            "`$OPEN`": true
        }
    },
    "tls": {
        "ca": "",
        "fingerprint": ""
    },
    "utility": {},
    "feature": {
        "`$CHILD`": {
            "`$OPEN`": true,
            "active": [
                "`$NOF`",
                {
                    "min": 1
                },
                "`$BOOLEAN`",
                "`$NIL`"
            ]
        },
        "debug": [
            "`$NOF`",
            {
                "min": 1
            },
            {
                "active": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$BOOLEAN`",
                    "`$NIL`"
                ],
                "max": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$NUMBER`",
                    "`$NIL`"
                ],
                "redact": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$LIST`",
                    "`$NIL`"
                ],
                "now": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$FUNCTION`",
                    "`$NIL`"
                ],
                "onEntry": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$FUNCTION`",
                    "`$NIL`"
                ]
            },
            "`$NIL`"
        ],
        "idempotency": [
            "`$NOF`",
            {
                "min": 1
            },
            {
                "active": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$BOOLEAN`",
                    "`$NIL`"
                ],
                "header": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$STRING`",
                    [
                        "`$EXACT`",
                        ""
                    ],
                    "`$NIL`"
                ],
                "methods": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$LIST`",
                    "`$NIL`"
                ],
                "ops": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$LIST`",
                    "`$NIL`"
                ],
                "keygen": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$FUNCTION`",
                    "`$NIL`"
                ]
            },
            "`$NIL`"
        ],
        "metrics": [
            "`$NOF`",
            {
                "min": 1
            },
            {
                "active": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$BOOLEAN`",
                    "`$NIL`"
                ],
                "now": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$FUNCTION`",
                    "`$NIL`"
                ],
                "sink": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$FUNCTION`",
                    "`$NIL`"
                ]
            },
            "`$NIL`"
        ],
        "paging": [
            "`$NOF`",
            {
                "min": 1
            },
            {
                "active": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$BOOLEAN`",
                    "`$NIL`"
                ],
                "afterVar": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$STRING`",
                    [
                        "`$EXACT`",
                        ""
                    ],
                    "`$NIL`"
                ],
                "cursorParam": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$STRING`",
                    [
                        "`$EXACT`",
                        ""
                    ],
                    "`$NIL`"
                ],
                "firstVar": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$STRING`",
                    [
                        "`$EXACT`",
                        ""
                    ],
                    "`$NIL`"
                ],
                "limitParam": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$STRING`",
                    [
                        "`$EXACT`",
                        ""
                    ],
                    "`$NIL`"
                ],
                "next": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$STRING`",
                    [
                        "`$EXACT`",
                        ""
                    ],
                    "`$NIL`"
                ],
                "pageParam": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$STRING`",
                    [
                        "`$EXACT`",
                        ""
                    ],
                    "`$NIL`"
                ],
                "startPage": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$NUMBER`",
                    "`$NIL`"
                ],
                "limit": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$NUMBER`",
                    "`$NIL`"
                ],
                "ops": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$LIST`",
                    "`$NIL`"
                ]
            },
            "`$NIL`"
        ],
        "ratelimit": [
            "`$NOF`",
            {
                "min": 1
            },
            {
                "active": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$BOOLEAN`",
                    "`$NIL`"
                ],
                "rate": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$NUMBER`",
                    "`$NIL`"
                ],
                "burst": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$NUMBER`",
                    "`$NIL`"
                ],
                "now": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$FUNCTION`",
                    "`$NIL`"
                ],
                "sleep": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$FUNCTION`",
                    "`$NIL`"
                ]
            },
            "`$NIL`"
        ],
        "retry": [
            "`$NOF`",
            {
                "min": 1
            },
            {
                "active": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$BOOLEAN`",
                    "`$NIL`"
                ],
                "factor": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$NUMBER`",
                    "`$NIL`"
                ],
                "maxDelay": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$NUMBER`",
                    "`$NIL`"
                ],
                "minDelay": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$NUMBER`",
                    "`$NIL`"
                ],
                "retries": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$NUMBER`",
                    "`$NIL`"
                ],
                "statuses": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$LIST`",
                    "`$NIL`"
                ],
                "jitter": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$BOOLEAN`",
                    "`$NIL`"
                ],
                "sleep": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$FUNCTION`",
                    "`$NIL`"
                ]
            },
            "`$NIL`"
        ],
        "station": [
            "`$NOF`",
            {
                "min": 1
            },
            {
                "active": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$BOOLEAN`",
                    "`$NIL`"
                ],
                "capture": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$STRING`",
                    [
                        "`$EXACT`",
                        ""
                    ],
                    "`$NIL`"
                ],
                "fromEnv": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$BOOLEAN`",
                    "`$NIL`"
                ],
                "instance": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$STRING`",
                    [
                        "`$EXACT`",
                        ""
                    ],
                    "`$NIL`"
                ],
                "profile": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$STRING`",
                    [
                        "`$EXACT`",
                        ""
                    ],
                    "`$NIL`"
                ],
                "register": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$BOOLEAN`",
                    "`$NIL`"
                ],
                "secret": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$STRING`",
                    [
                        "`$EXACT`",
                        ""
                    ],
                    "`$NIL`"
                ],
                "url": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$STRING`",
                    [
                        "`$EXACT`",
                        ""
                    ],
                    "`$NIL`"
                ],
                "as": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$STRING`",
                    "`$NIL`"
                ],
                "calleropts": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$MAP`",
                    "`$NIL`"
                ],
                "station": "`$ANY`"
            },
            "`$NIL`"
        ],
        "test": [
            "`$NOF`",
            {
                "min": 1
            },
            {
                "active": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$BOOLEAN`",
                    "`$NIL`"
                ],
                "entity": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$MAP`",
                    "`$NIL`"
                ],
                "net": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$MAP`",
                    "`$NIL`"
                ]
            },
            "`$NIL`"
        ],
        "timeout": [
            "`$NOF`",
            {
                "min": 1
            },
            {
                "active": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$BOOLEAN`",
                    "`$NIL`"
                ],
                "ms": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$NUMBER`",
                    "`$NIL`"
                ],
                "clearTimer": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$FUNCTION`",
                    "`$NIL`"
                ],
                "now": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$FUNCTION`",
                    "`$NIL`"
                ],
                "setTimer": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$FUNCTION`",
                    "`$NIL`"
                ]
            },
            "`$NIL`"
        ]
    }
};
exports.OPTSPEC = OPTSPEC;
const ENTITYSPEC = {};
exports.ENTITYSPEC = ENTITYSPEC;
//# sourceMappingURL=Schema.js.map