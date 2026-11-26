import { OBYOMParams } from './webgpu/Background';
import { serializeSceneSnapshot, deserializeSceneSnapshot } from './scene/serialization';
import { InMemorySceneStore, createSceneStore } from './scene/SceneStore';
import type { AssetSource, AssetType, Bounds, CameraState, GeometryMetadata, ModelAsset, ObyomManifest, Quat, RelationType, SceneCommand, SceneNode, SceneNodeKind, SceneRelation, SceneSnapshot, SceneState, SceneStore, Transform, Vec3, ViewState, TextureAsset, Material, MaterialBinding, MaterialScope } from './scene/types';
export { serializeSceneSnapshot, deserializeSceneSnapshot, InMemorySceneStore, createSceneStore };
export type { AssetSource, AssetType, Bounds, CameraState, GeometryMetadata, ModelAsset, ObyomManifest, Quat, RelationType, SceneCommand, SceneNode, SceneNodeKind, SceneRelation, SceneSnapshot, SceneState, SceneStore, Transform, Vec3, ViewState, TextureAsset, Material, MaterialBinding, MaterialScope, };
export { OBYOMParams, BackgroundOptions, BackgroundImageOptions, BackgroundColor, BackgroundImageSource } from './webgpu/Background';
export interface OBYOMOptions {
    canvas: string | HTMLCanvasElement;
    params?: OBYOMParams;
}
/** Public entry point for the Obyom WebGPU viewer. */
export declare class OBYOM {
    private readonly canvas;
    private readonly params;
    private readonly originalTouchAction;
    private readonly originalUserSelect;
    private readonly originalWebkitUserSelect;
    private renderer;
    private geometry;
    private started;
    private startPromise;
    private recoveryPromise;
    private lifecycleVersion;
    private rendererGeneration;
    private listenersAttached;
    private animationFrame;
    private renderDirty;
    private readonly handleResize;
    private emitDebug;
    private readonly handleDeviceLost;
    private readonly pointers;
    private lastPointerX;
    private lastPointerY;
    private panX;
    private panY;
    private rotationX;
    private rotationY;
    private zoom;
    private modelCenter;
    private modelLargestSide;
    private pinchDistance;
    private pinchCenterX;
    private pinchCenterY;
    private readonly projectionMatrix;
    private readonly viewMatrix;
    private readonly viewProjectionMatrix;
    private readonly modelMatrix;
    private readonly normalMatrix;
    private readonly handlePointerDown;
    private readonly handlePointerMove;
    private readonly stopPointer;
    private readonly handlePointerUp;
    private readonly handleWheel;
    constructor(options: OBYOMOptions);
    /** Initializes WebGPU and starts the render loop. */
    start(): Promise<void>;
    private initialize;
    private recoverFromDeviceLoss;
    private attachListeners;
    private detachListeners;
    private releaseRenderer;
    /** Stops rendering, removes DOM listeners, and releases WebGPU resources. */
    destroy(): void;
    /** Loads an STL model and uploads it to the initialized renderer. */
    load(path: string): Promise<void>;
    private requestRender;
    private renderFrame;
    private resolveCanvas;
    private createViewProjectionMatrix;
    private multiplyMatrices;
    private createFittedModelMatrices;
    private calculateModelBounds;
    private updatePinchState;
    private getGestureState;
    private clamp;
}
