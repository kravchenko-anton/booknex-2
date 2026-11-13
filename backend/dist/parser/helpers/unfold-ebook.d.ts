import type { UnfoldOutput } from '../parser.dto.js';
export declare const clearHtmlElement: (element: Element) => Element;
export declare const updatedContent: (text: string) => Promise<string>;
export declare const getEbook: (buffer: Buffer) => Promise<UnfoldOutput>;
