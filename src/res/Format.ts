/**
 * @description Define various format types used in the GPU context.
 */
type TypedArray1DFormat =
    | Int8Array
    | Uint8Array
    | Uint8ClampedArray
    | Int16Array
    | Uint16Array
    | Int32Array
    | Uint32Array
    | Float32Array
    | Float64Array
    ;

/**
 * @description Define a 1D typed array format.
 */
type TypedArray2DFormat = Array<TypedArray1DFormat>;

/**
 * @description Define a 2D typed array format as an array of 1D typed arrays.
 */
type BlendFormat =
    | 'disable'             //
    | 'opaque'
    | 'addAlphaSrcOneDst'   // color = src * k + dst * ( 1- k);
    ;

/**
 * @description Define blend formats for color blending operations.
 */
type ColorLoadStoreFormat =
    | 'clearStore' // load clear, store store
    | 'loadStore'   // load: load, store store
    ;

/**
 * @description Define multi-sample formats for anti-aliasing.
 */
type MultiSampleFormat =
    | '1x'
    | '2x'
    | '4x'
    | '8x'
    ;

/**
 * @description
 * - recordingCommandStart, emit event when graph's let recording command start.
 * - recordingCommandEnd, emit event when graph's let recording command end.
 */
type FrameStageFormat =
    | 'recordingCommandStart'
    | 'recordingCommandEnd'
    ;

/**
 * @description Define frame stage formats for recording command events.
 */
type PropertyFormat =
    | 'none'
    | 'computeDispatch'
    | 'computeIndirectDispatch'
    | 'drawCount'
    | 'drawIndexedStorage'
    | 'drawIndexed'
    | 'drawIndirect'
    | 'multiDrawIndirect'
    | 'drawIndexedIndirect'
    | 'multiDrawIndexedIndirect'
    | 'vertexBuffer'
    | 'uniformBuffer'
    | 'indexBuffer'
    | 'storageBuffer'
    | 'surfaceTexture2D'
    | 'textureStorage2D'
    | 'renderPipeline'
    | 'computePipeline'
    | 'renderLet'
    | 'computeLet'
    | 'texture1D'
    | 'texture2D'
    | 'texutre3D'
    | 'textureCube'
    | 'texture2DArray'
    | 'textureCubeArray'
    | 'textureSampler'
    ;

/**
 * @description Define depth load/store formats for depth textures.
 */
type DepthLoadStoreFormat =
    | 'loadStore'
    | 'clearStore'
    ;

/**
 * @description Define stencil load/store formats for stencil textures.
 */
type StencilLoadStoreFormat =
    | 'loadStore'
    | 'clearStore'
    ;

/**
 * @description Define stencil load/store formats for stencil textures.
 */
type StencilStateFormat =
    | 'alwaysKeep'
    ;

/**
 * @description Define stencil state formats.
 */
type CullFormat =
    | 'none'
    | 'frontCW'
    | 'frontCCW'
    | 'backCW'
    | 'backCCW'
    ;

/**
 * @description Define cull formats for face culling in rendering.
 */
type FeatureNameFormat = GPUFeatureName
    | 'chromium-experimental-multi-draw-indirect'
    | 'chromium-experimental-snorm16-texture-formats'
    | 'chromium-experimental-timestamp-query-inside-passes'
    | 'chromium-experimental-unorm16-texture-formats'
    ;

export type {
    CullFormat,
    StencilStateFormat,
    ColorLoadStoreFormat,
    DepthLoadStoreFormat,
    StencilLoadStoreFormat,
    BlendFormat,
    MultiSampleFormat,
    PropertyFormat,
    FrameStageFormat,
    TypedArray1DFormat,
    TypedArray2DFormat,
    FeatureNameFormat
}