import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace closeArchiveSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    endedTimestamp: {
      displayName: 'EndedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isComplete: {
      displayName: 'IsComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sessionLabel: {
      displayName: 'SessionLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedTimestamp: {
      displayName: 'StartedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalCaptures: {
      displayName: 'TotalCaptures';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Finalize an archive session by setting the ended timestamp and marking it as complete, preventing further captures from being added.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sessionLabel: ActionParam.PrimitiveType<'string'>;

    readonly startedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalCaptures?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalize an archive session by setting the ended timestamp and marking it as complete, preventing further captures from being added.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: closeArchiveSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<closeArchiveSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalize an archive session by setting the ended timestamp and marking it as complete, preventing further captures from being added.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} endedTimestamp
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isComplete]
 * @param {ActionParam.PrimitiveType<"string">} sessionLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} startedTimestamp
 * @param {ActionParam.PrimitiveType<"integer">} [totalCaptures]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface closeArchiveSession extends ActionDefinition<closeArchiveSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'closeArchiveSession';
    description: 'Finalize an archive session by setting the ended timestamp and marking it as complete, preventing further captures from being added.';
    displayName: 'Close Archive Session';
    modifiedEntities: {
      ArchiveSession: {
        created: true;
        modified: false;
      };
    };
    parameters: closeArchiveSession.ParamsDefinition;
    rid: 'ri.action.close-archive-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'close-archive-session';

    signatures: closeArchiveSession.Signatures;
  };
  apiName: 'closeArchiveSession';
  type: 'action';
  unsanitizedApiName: 'close-archive-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const closeArchiveSession: closeArchiveSession = {
  apiName: 'closeArchiveSession',
  type: 'action',
  unsanitizedApiName: 'close-archive-session',
  osdkMetadata: $osdkMetadata,
};
