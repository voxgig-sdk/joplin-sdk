"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Response = void 0;
const StructUtility_1 = require("./utility/StructUtility");
class Response {
    status;
    statusText;
    headers;
    json;
    // The body as the transport read it, once; undefined where it offers no text.
    text;
    err;
    body;
    constructor(resmap) {
        this.status = (0, StructUtility_1.getprop)(resmap, 'status', -1);
        this.statusText = (0, StructUtility_1.getprop)(resmap, 'statusText', '');
        this.headers = (0, StructUtility_1.getprop)(resmap, 'headers');
        this.text = readText(resmap);
        this.json = readJson(resmap, this.text);
        this.body = (0, StructUtility_1.getprop)(resmap, 'body');
        this.err = (0, StructUtility_1.getprop)(resmap, 'err');
    }
}
exports.Response = Response;
function readText(resmap) {
    let read;
    return 'function' === typeof resmap.text ?
        () => read = read ?? Promise.resolve(resmap.text()) :
        async () => undefined;
}
// Parsed from the text, so the body is read once. An empty body, such as the
// one an accepted delete answers with, is no body: parsing it as JSON would
// throw after the call has succeeded.
function readJson(resmap, readtext) {
    if ('function' === typeof resmap.text) {
        return async () => {
            const text = String(await readtext());
            if ('' === text.trim()) {
                return undefined;
            }
            try {
                return JSON.parse(text);
            }
            catch (err) {
                err.text = text;
                throw err;
            }
        };
    }
    return resmap.json ? resmap.json.bind(resmap) : async () => undefined;
}
//# sourceMappingURL=Response.js.map