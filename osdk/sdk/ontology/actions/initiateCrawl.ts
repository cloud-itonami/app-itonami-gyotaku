import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateCrawl {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    crawlCount: {
      displayName: 'CrawlCount';
      multiplicity: false;
      nullable: true;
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
    firstSeenTimestamp: {
      displayName: 'FirstSeenTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastCrawlTimestamp: {
      displayName: 'LastCrawlTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    normalizedUrl: {
      displayName: 'NormalizedUrl';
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
    urlString: {
      displayName: 'UrlString';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Trigger a new crawl of the specified URL, creating a GyotakuCapture record and updating the crawl count and last crawl timestamp.
   */
  export interface Params {
    readonly crawlCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly firstSeenTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastCrawlTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly normalizedUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly urlString: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger a new crawl of the specified URL, creating a GyotakuCapture record and updating the crawl count and last crawl timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateCrawl.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateCrawl.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger a new crawl of the specified URL, creating a GyotakuCapture record and updating the crawl count and last crawl timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [crawlCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} firstSeenTimestamp
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCrawlTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} normalizedUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} urlString
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateCrawl extends ActionDefinition<initiateCrawl.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateCrawl';
    description: 'Trigger a new crawl of the specified URL, creating a GyotakuCapture record and updating the crawl count and last crawl timestamp.';
    displayName: 'Initiate Crawl';
    modifiedEntities: {
      CrawledUrl: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateCrawl.ParamsDefinition;
    rid: 'ri.action.initiate-crawl';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-crawl';

    signatures: initiateCrawl.Signatures;
  };
  apiName: 'initiateCrawl';
  type: 'action';
  unsanitizedApiName: 'initiate-crawl';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateCrawl: initiateCrawl = {
  apiName: 'initiateCrawl',
  type: 'action',
  unsanitizedApiName: 'initiate-crawl',
  osdkMetadata: $osdkMetadata,
};
