import { IndirectBuffer } from "../../res/buffer/IndirectBuffer";
import { BaseProperty } from "../BaseProperty";

/**
 * @description
 * Defines a type for a function that returns a number, used for dynamic workgroup sizes.
 * support dynamic work size 
 * - x: WorkSizeHandle
 * - y: WorkSizeHandle
 * - z: WorkSizeHandle
 */
type WorkSizeHandle = { (): number; }

/**
 * @description
 * Represents a compute property that supports dynamic workgroup sizes for GPU compute dispatch.
 * @class ComputeProperty
 */
class ComputeProperty extends BaseProperty {
    /**
     * @description
     * The number of workgroups in the X dimension.
     */
    private groupX?: number;

    /**
     * @description
     * The number of workgroups in the Y dimension.
     */
    private groupY?: number;

    /**
     * @description
     * The number of workgroups in the Z dimension.
     */
    private groupZ?: number;

    /**
     * @description
     * The work size handle for the X dimension.
     */
    private hanlderX?: WorkSizeHandle;

    /**
     * @description
     * The work size handle for the Y dimension.
     */
    private hanlderY?: WorkSizeHandle;

    /**
     * @description
     * The work size handle for the Z dimension.
     */
    private hanlderZ?: WorkSizeHandle;

    /**
     * @description
     * The indirect buffer used for compute dispatch.
     */
    private IndirectBuffer?: IndirectBuffer;

    /**
     * @description
     * The offset within the indirect buffer for the compute dispatch.
     */
    private indirectOffset?: number;

    /**
     * 
     * @param [number|WorkSizeHandle] x 
     * @param [number|WorkSizeHandle] y 
     * @param [number|WorkSizeHandle] z 
     * 
     */
    constructor(x: WorkSizeHandle, y: number, z: number)
    constructor(x: WorkSizeHandle, y: WorkSizeHandle, z: number)
    constructor(x: WorkSizeHandle, y: WorkSizeHandle, z: WorkSizeHandle)
    constructor(x: number, y: number, z: number)
    constructor(x: IndirectBuffer, y: number)
    constructor(a: number | WorkSizeHandle | IndirectBuffer, b: number | WorkSizeHandle, c?: number | WorkSizeHandle) {
        super('compute property');

        // input a
        if (typeof a === 'number') {
            this.groupX = a;
            this.propertyFormat = 'computeDispatch';
        }
        else if (typeof a === "function" && a.length === 0) {
            this.hanlderX = a;
            this.propertyFormat = 'computeDispatch';
        }

        // input b
        if (typeof b === 'number') {
            this.groupY = b;
            this.propertyFormat = 'computeDispatch';
        }
        else if (typeof b === "function" && b.length === 0) {
            this.hanlderY = b;
            this.propertyFormat = 'computeDispatch';
        }

        // input c
        if (typeof c === 'number') {
            this.groupZ = c;
            this.propertyFormat = 'computeDispatch';
        }
        else if (typeof c === "function" && c.length === 0) {
            this.hanlderZ = c;
            this.propertyFormat = 'computeDispatch';
        }

        // indirect dispatch
        if (c === undefined && a instanceof IndirectBuffer) {
            this.propertyFormat = 'computeIndirectDispatch';
            this.IndirectBuffer = a;
            this.indirectOffset = (b as number) || 0;
        }
    }

    /**
     * @description
     * Get the number of workgroups in the X dimension.
     * @returns 
     */
    getGroupX = (): number => {
        if (this.hanlderX) {
            return this.hanlderX();
        }
        return this.groupX as number;
    }

    /**
     * @description
     * Get the number of workgroups in the Y dimension.
     * @returns 
     */
    getGroupY = (): number => {
        if (this.hanlderY) {
            return this.hanlderY();
        }
        return this.groupY as number;
    }

    /**
     * @description
     * Get the number of workgroups in the Z dimension.
     * @returns 
     */
    getGroupZ = (): number => {
        if (this.hanlderZ) {
            return this.hanlderZ();
        }
        return this.groupZ as number;
    }

    getIndirectBuffer = (): IndirectBuffer | undefined => {
        return this.IndirectBuffer;
    }

    getIndirectOffset = (): number => {
        return this.indirectOffset || 0;
    }
}

export {
    ComputeProperty
}