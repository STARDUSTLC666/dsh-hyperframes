import { MediaStore, type TrashPathFn, type TrashPathsFn } from './media-store.js';
import { type MediaEngine } from './media-templates.js';
interface MediaJob {
    id: string;
    kind: 'prepare' | 'preview' | 'render';
    projectId?: string;
    revision?: number;
    state: 'running' | 'done' | 'failed' | 'cancelled';
    stage: string;
    stageCode?: string;
    lines: string[];
    url?: string;
    output?: string;
}
/** The node_modules folder holding the hyperframes installed with this plugin, when it is the version the workbench pins and carries the
 *  pinned gsap; null when there is none, and the workbench then downloads them into its runtime folder on prepare as before. */
export declare function installedHyperframes(): string | null;
export declare class MediaWorkbench {
    readonly engine: MediaEngine;
    readonly store: MediaStore;
    readonly route: string;
    readonly runtime: string;
    private jobs;
    private starting;
    private disposed;
    /** node_modules with the engine already installed (hyperframes only); null: download it into runtime on prepare. */
    readonly installed: string | null;
    constructor(engine: MediaEngine, root?: string, options?: {
        trashPath?: TrashPathFn;
        trashPaths?: TrashPathsFn;
        installed?: string | null;
    });
    private modules;
    private explicitBrowserEnv;
    private setStage;
    private safeRemoveRunDir;
    private pruneRunWorkdir;
    private browserFile;
    environment(): Promise<{
        ready: boolean;
        version: string;
        node: string;
        hint: string;
        installed: boolean;
    }>;
    job(id: string): MediaJob;
    private logLine;
    private log;
    private stopChild;
    private run;
    private cli;
    start(kind: MediaJob['kind'], id?: string, revision?: unknown): Promise<MediaJob>;
    private execute;
    cancel(id: string): MediaJob;
    dispose(): void;
    private guard;
    fetch(request: Request): Promise<Response>;
}
export declare function installMediaWorkbench(ctx: any, engine: MediaEngine): MediaWorkbench;
export {};
