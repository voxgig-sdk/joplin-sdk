import type { Context, FeatureOptions } from '../../types';
import type { JoplinSDK } from '../../JoplinSDK';
import { BaseFeature } from '../base/BaseFeature';
declare class PagingFeature extends BaseFeature {
    version: string;
    name: string;
    active: boolean;
    _client?: JoplinSDK;
    _options: any;
    init(ctx: Context, options: FeatureOptions): void | Promise<any>;
    PreRequest(this: any, ctx: any): any;
    PreResult(this: any, ctx: any): void;
    _graphqlPreRequest(this: any, ctx: any, paging: any): void;
    _isLink(this: any, next: any): boolean;
    _origin(this: any, text: any): string;
    _foreign(this: any, link: any, base: any): boolean;
    _resolve(this: any, link: string, url: any): string;
    _follow(this: any, spec: any, next: string): void;
    _unescape(this: any, text: string): string;
    _isList(this: any, ctx: any): boolean;
    _header(this: any, headers: any, name: string): any;
    _num(this: any, v: any): number | undefined;
}
export { PagingFeature };
