import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagSignificantChange {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    changeType: {
      displayName: 'ChangeType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    detectedTimestamp: {
      displayName: 'DetectedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    diffSizeBytes: {
      displayName: 'DiffSizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isSignificant: {
      displayName: 'IsSignificant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    similarityScore: {
      displayName: 'SimilarityScore';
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
   * Mark a detected content change as significant, triggering notification to readers who have bookmarked the associated URL.
   */
  export interface Params {
    readonly changeType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly diffSizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSignificant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly similarityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a detected content change as significant, triggering notification to readers who have bookmarked the associated URL.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagSignificantChange.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagSignificantChange.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a detected content change as significant, triggering notification to readers who have bookmarked the associated URL.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} changeType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} detectedTimestamp
 * @param {ActionParam.PrimitiveType<"integer">} diffSizeBytes
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSignificant]
 * @param {ActionParam.PrimitiveType<"double">} [similarityScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagSignificantChange extends ActionDefinition<flagSignificantChange.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagSignificantChange';
    description: 'Mark a detected content change as significant, triggering notification to readers who have bookmarked the associated URL.';
    displayName: 'Flag Significant Change';
    modifiedEntities: {
      ContentChange: {
        created: true;
        modified: false;
      };
    };
    parameters: flagSignificantChange.ParamsDefinition;
    rid: 'ri.action.flag-significant-change';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-significant-change';

    signatures: flagSignificantChange.Signatures;
  };
  apiName: 'flagSignificantChange';
  type: 'action';
  unsanitizedApiName: 'flag-significant-change';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagSignificantChange: flagSignificantChange = {
  apiName: 'flagSignificantChange',
  type: 'action',
  unsanitizedApiName: 'flag-significant-change',
  osdkMetadata: $osdkMetadata,
};
