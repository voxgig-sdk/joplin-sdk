declare const OPTSPEC: {
    allow: {
        method: string;
        op: string;
    };
    apikey: string;
    auth: {
        basic: boolean;
        in: string;
        name: string;
        prefix: string;
    };
    base: string;
    clean: {
        active: boolean;
        hint: string;
        keys: string;
        mask: string;
        min: string;
        values: string;
    };
    entity: {
        "`$CHILD`": {
            "`$OPEN`": boolean;
            active: boolean;
            alias: {};
        };
    };
    extend: string;
    headers: {
        "`$CHILD`": string;
    };
    prefix: string;
    secret: string;
    server: {
        "`$CHILD`": string;
    };
    suffix: string;
    system: {
        fetch: string;
    };
    test: {
        active: boolean;
        entity: {
            "`$OPEN`": boolean;
        };
    };
    tls: {
        ca: string;
        fingerprint: string;
    };
    utility: {};
    feature: {
        "`$CHILD`": {
            "`$OPEN`": boolean;
            active: (string | {
                min: number;
            })[];
        };
        debug: (string | {
            min: number;
            active?: undefined;
            max?: undefined;
            redact?: undefined;
            now?: undefined;
            onEntry?: undefined;
        } | {
            active: (string | {
                min: number;
            })[];
            max: (string | {
                min: number;
            })[];
            redact: (string | {
                min: number;
            })[];
            now: (string | {
                min: number;
            })[];
            onEntry: (string | {
                min: number;
            })[];
            min?: undefined;
        })[];
        idempotency: (string | {
            min: number;
            active?: undefined;
            header?: undefined;
            methods?: undefined;
            ops?: undefined;
            keygen?: undefined;
        } | {
            active: (string | {
                min: number;
            })[];
            header: (string | string[] | {
                min: number;
            })[];
            methods: (string | {
                min: number;
            })[];
            ops: (string | {
                min: number;
            })[];
            keygen: (string | {
                min: number;
            })[];
            min?: undefined;
        })[];
        metrics: (string | {
            min: number;
            active?: undefined;
            now?: undefined;
            sink?: undefined;
        } | {
            active: (string | {
                min: number;
            })[];
            now: (string | {
                min: number;
            })[];
            sink: (string | {
                min: number;
            })[];
            min?: undefined;
        })[];
        paging: (string | {
            min: number;
            active?: undefined;
            afterVar?: undefined;
            cursorParam?: undefined;
            firstVar?: undefined;
            limitParam?: undefined;
            next?: undefined;
            pageParam?: undefined;
            startPage?: undefined;
            limit?: undefined;
            ops?: undefined;
        } | {
            active: (string | {
                min: number;
            })[];
            afterVar: (string | string[] | {
                min: number;
            })[];
            cursorParam: (string | string[] | {
                min: number;
            })[];
            firstVar: (string | string[] | {
                min: number;
            })[];
            limitParam: (string | string[] | {
                min: number;
            })[];
            next: (string | string[] | {
                min: number;
            })[];
            pageParam: (string | string[] | {
                min: number;
            })[];
            startPage: (string | {
                min: number;
            })[];
            limit: (string | {
                min: number;
            })[];
            ops: (string | {
                min: number;
            })[];
            min?: undefined;
        })[];
        ratelimit: (string | {
            min: number;
            active?: undefined;
            rate?: undefined;
            burst?: undefined;
            now?: undefined;
            sleep?: undefined;
        } | {
            active: (string | {
                min: number;
            })[];
            rate: (string | {
                min: number;
            })[];
            burst: (string | {
                min: number;
            })[];
            now: (string | {
                min: number;
            })[];
            sleep: (string | {
                min: number;
            })[];
            min?: undefined;
        })[];
        retry: (string | {
            min: number;
            active?: undefined;
            factor?: undefined;
            maxDelay?: undefined;
            minDelay?: undefined;
            retries?: undefined;
            statuses?: undefined;
            jitter?: undefined;
            sleep?: undefined;
        } | {
            active: (string | {
                min: number;
            })[];
            factor: (string | {
                min: number;
            })[];
            maxDelay: (string | {
                min: number;
            })[];
            minDelay: (string | {
                min: number;
            })[];
            retries: (string | {
                min: number;
            })[];
            statuses: (string | {
                min: number;
            })[];
            jitter: (string | {
                min: number;
            })[];
            sleep: (string | {
                min: number;
            })[];
            min?: undefined;
        })[];
        station: (string | {
            min: number;
            active?: undefined;
            capture?: undefined;
            fromEnv?: undefined;
            instance?: undefined;
            profile?: undefined;
            register?: undefined;
            secret?: undefined;
            url?: undefined;
            as?: undefined;
            calleropts?: undefined;
            station?: undefined;
        } | {
            active: (string | {
                min: number;
            })[];
            capture: (string | string[] | {
                min: number;
            })[];
            fromEnv: (string | {
                min: number;
            })[];
            instance: (string | string[] | {
                min: number;
            })[];
            profile: (string | string[] | {
                min: number;
            })[];
            register: (string | {
                min: number;
            })[];
            secret: (string | string[] | {
                min: number;
            })[];
            url: (string | string[] | {
                min: number;
            })[];
            as: (string | {
                min: number;
            })[];
            calleropts: (string | {
                min: number;
            })[];
            station: string;
            min?: undefined;
        })[];
        test: (string | {
            min: number;
            active?: undefined;
            entity?: undefined;
            net?: undefined;
        } | {
            active: (string | {
                min: number;
            })[];
            entity: (string | {
                min: number;
            })[];
            net: (string | {
                min: number;
            })[];
            min?: undefined;
        })[];
        timeout: (string | {
            min: number;
            active?: undefined;
            ms?: undefined;
            clearTimer?: undefined;
            now?: undefined;
            setTimer?: undefined;
        } | {
            active: (string | {
                min: number;
            })[];
            ms: (string | {
                min: number;
            })[];
            clearTimer: (string | {
                min: number;
            })[];
            now: (string | {
                min: number;
            })[];
            setTimer: (string | {
                min: number;
            })[];
            min?: undefined;
        })[];
    };
};
declare const ENTITYSPEC: {};
export { OPTSPEC, ENTITYSPEC, };
