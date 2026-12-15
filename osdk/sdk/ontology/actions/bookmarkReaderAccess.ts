import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace bookmarkReaderAccess {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accessTimestamp: {
      displayName: 'AccessTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    captureIdsViewed: {
      displayName: 'CaptureIdsViewed';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isBookmarked: {
      displayName: 'IsBookmarked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    readerId: {
      displayName: 'ReaderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    viewDurationMs: {
      displayName: 'ViewDurationMs';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Bookmark a reader access session for later review, setting the isBookmarked flag to true.
   */
  export interface Params {
    readonly accessTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly captureIdsViewed?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBookmarked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly readerId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly viewDurationMs: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Bookmark a reader access session for later review, setting the isBookmarked flag to true.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: bookmarkReaderAccess.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<bookmarkReaderAccess.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Bookmark a reader access session for later review, setting the isBookmarked flag to true.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} accessTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [captureIdsViewed]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isBookmarked]
 * @param {ActionParam.PrimitiveType<"string">} readerId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} viewDurationMs
 */
export interface bookmarkReaderAccess extends ActionDefinition<bookmarkReaderAccess.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'bookmarkReaderAccess';
    description: 'Bookmark a reader access session for later review, setting the isBookmarked flag to true.';
    displayName: 'Bookmark Reader Access';
    modifiedEntities: {
      ReaderAccess: {
        created: true;
        modified: false;
      };
    };
    parameters: bookmarkReaderAccess.ParamsDefinition;
    rid: 'ri.action.bookmark-reader-access';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'bookmark-reader-access';

    signatures: bookmarkReaderAccess.Signatures;
  };
  apiName: 'bookmarkReaderAccess';
  type: 'action';
  unsanitizedApiName: 'bookmark-reader-access';
  osdkMetadata: typeof $osdkMetadata;
}

export const bookmarkReaderAccess: bookmarkReaderAccess = {
  apiName: 'bookmarkReaderAccess',
  type: 'action',
  unsanitizedApiName: 'bookmark-reader-access',
  osdkMetadata: $osdkMetadata,
};
