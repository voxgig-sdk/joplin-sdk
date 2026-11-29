declare class Control {
    throw?: boolean;
    err?: any;
    explain?: any;
    accept?: string;
    signal?: AbortSignal;
    constructor(ctrlmap: Record<string, any>);
}
export { Control, };
