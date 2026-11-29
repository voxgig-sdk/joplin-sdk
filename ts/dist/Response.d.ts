declare class Response {
    status: number;
    statusText: string;
    headers: any;
    json: Function;
    text: () => Promise<string | undefined>;
    err?: Error;
    body?: any;
    constructor(resmap: Record<string, any>);
}
export { Response, };
