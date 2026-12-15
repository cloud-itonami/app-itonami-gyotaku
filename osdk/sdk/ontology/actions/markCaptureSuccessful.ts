import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace markCaptureSuccessful {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    captureTimestamp: {
      displayName: 'CaptureTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    contentHash: {
      displayName: 'ContentHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    contentLengthBytes: {
      displayName: 'ContentLengthBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    httpStatusCode: {
      displayName: 'HttpStatusCode';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    isSuccessful: {
      displayName: 'IsSuccessful';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    responseTimeMs: {
      displayName: 'ResponseTimeMs';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Mark a gyotaku capture as successfully completed, updating the isSuccessful flag and recording the final response metrics.
   */
  export interface Params {
    readonly captureTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly contentHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly contentLengthBytes: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly httpStatusCode: ActionParam.PrimitiveType<'integer'>;

    readonly isSuccessful?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly responseTimeMs?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a gyotaku capture as successfully completed, updating the isSuccessful flag and recording the final response metrics.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: markCaptureSuccessful.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<markCaptureSuccessful.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a gyotaku capture as successfully completed, updating the isSuccessful flag and recording the final response metrics.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} captureTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [contentHash]
 * @param {ActionParam.PrimitiveType<"integer">} contentLengthBytes
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} httpStatusCode
 * @param {ActionParam.PrimitiveType<"boolean">} [isSuccessful]
 * @param {ActionParam.PrimitiveType<"double">} [responseTimeMs]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface markCaptureSuccessful extends ActionDefinition<markCaptureSuccessful.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'markCaptureSuccessful';
    description: 'Mark a gyotaku capture as successfully completed, updating the isSuccessful flag and recording the final response metrics.';
    displayName: 'Mark Capture Successful';
    modifiedEntities: {
      GyotakuCapture: {
        created: true;
        modified: false;
      };
    };
    parameters: markCaptureSuccessful.ParamsDefinition;
    rid: 'ri.action.mark-capture-successful';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'mark-capture-successful';

    signatures: markCaptureSuccessful.Signatures;
  };
  apiName: 'markCaptureSuccessful';
  type: 'action';
  unsanitizedApiName: 'mark-capture-successful';
  osdkMetadata: typeof $osdkMetadata;
}

export const markCaptureSuccessful: markCaptureSuccessful = {
  apiName: 'markCaptureSuccessful',
  type: 'action',
  unsanitizedApiName: 'mark-capture-successful',
  osdkMetadata: $osdkMetadata,
};
