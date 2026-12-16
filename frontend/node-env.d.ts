interface Buffer extends Uint8Array {
  toString(encoding?: string, start?: number, end?: number): string;
  equals(otherBuffer: Uint8Array): boolean;
}

declare var Buffer: {
  from(data: string, encoding?: string): Buffer;
  from(data: ArrayBuffer | SharedArrayBuffer | ArrayLike<number> | Uint8Array): Buffer;
  alloc(size: number, fill?: string | Buffer | number, encoding?: string): Buffer;
  isBuffer(obj: unknown): obj is Buffer;
  concat(list: ReadonlyArray<Uint8Array>, totalLength?: number): Buffer;
  byteLength(string: string | Uint8Array, encoding?: string): number;
};

declare namespace NodeJS {
  interface ProcessEnv {
    [key: string]: string | undefined;
  }

  interface Process {
    env: ProcessEnv;
    cwd(): string;
    platform: string;
    version: string;
    argv: string[];
    client?: boolean;
    server?: boolean;
    exit(code?: number): never;
  }
}

declare var process: NodeJS.Process;

declare module 'crypto' {
  export interface Hmac {
    update(data: string | Uint8Array): this;
    digest(): Buffer;
    digest(encoding: 'hex' | 'base64' | 'base64url'): string;
  }
  export interface Hash {
    update(data: string | Uint8Array): this;
    digest(): Buffer;
    digest(encoding: 'hex' | 'base64' | 'base64url'): string;
  }
  export function createHmac(algorithm: string, key: string | Uint8Array): Hmac;
  export function createHash(algorithm: string): Hash;
  export function randomUUID(): string;
  export function randomBytes(size: number): Buffer;
  export function timingSafeEqual(a: Uint8Array, b: Uint8Array): boolean;
}

declare module 'fs' {
  export function existsSync(path: string): boolean;
  export function readFileSync(path: string): Buffer;
  export function readFileSync(path: string, encoding: 'utf8' | 'utf-8' | 'base64' | 'hex' | string): string;
  export function writeFileSync(
    path: string,
    data: string | Uint8Array,
    options?: string | { encoding?: string; mode?: number; flag?: string }
  ): void;
  export function mkdirSync(
    path: string,
    options?: { recursive?: boolean; mode?: number }
  ): string | undefined;
  export function unlinkSync(path: string): void;
  export function readdirSync(path: string): string[];
}

declare module 'path' {
  export const sep: string;
  export function join(...paths: string[]): string;
  export function resolve(...paths: string[]): string;
  export function dirname(p: string): string;
  export function basename(p: string, ext?: string): string;
  export function extname(p: string): string;
}

declare module 'os' {
  export function tmpdir(): string;
  export function homedir(): string;
  export function platform(): string;
}

declare module 'events' {
  export class EventEmitter {
    on(eventName: string | symbol, listener: (...args: any[]) => void): this;
    once(eventName: string | symbol, listener: (...args: any[]) => void): this;
    off(eventName: string | symbol, listener: (...args: any[]) => void): this;
    removeListener(eventName: string | symbol, listener: (...args: any[]) => void): this;
    emit(eventName: string | symbol, ...args: any[]): boolean;
    setMaxListeners(n: number): this;
  }
  export default EventEmitter;
}
