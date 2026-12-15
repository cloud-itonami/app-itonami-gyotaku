import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateFleetNode {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capacitySlots: {
      displayName: 'CapacitySlots';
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
    isOnline: {
      displayName: 'IsOnline';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastHeartbeatTimestamp: {
      displayName: 'LastHeartbeatTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    nodeName: {
      displayName: 'NodeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    regionCode: {
      displayName: 'RegionCode';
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
  };

  /**
   * Take a fleet node offline by setting isOnline to false, halting any new crawl assignments to this node.
   */
  export interface Params {
    readonly capacitySlots: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOnline?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastHeartbeatTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly nodeName: ActionParam.PrimitiveType<'string'>;

    readonly regionCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Take a fleet node offline by setting isOnline to false, halting any new crawl assignments to this node.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateFleetNode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateFleetNode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Take a fleet node offline by setting isOnline to false, halting any new crawl assignments to this node.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} capacitySlots
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOnline]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastHeartbeatTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} nodeName
 * @param {ActionParam.PrimitiveType<"string">} regionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateFleetNode extends ActionDefinition<deactivateFleetNode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateFleetNode';
    description: 'Take a fleet node offline by setting isOnline to false, halting any new crawl assignments to this node.';
    displayName: 'Deactivate Fleet Node';
    modifiedEntities: {
      FleetNode: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateFleetNode.ParamsDefinition;
    rid: 'ri.action.deactivate-fleet-node';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-fleet-node';

    signatures: deactivateFleetNode.Signatures;
  };
  apiName: 'deactivateFleetNode';
  type: 'action';
  unsanitizedApiName: 'deactivate-fleet-node';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateFleetNode: deactivateFleetNode = {
  apiName: 'deactivateFleetNode',
  type: 'action',
  unsanitizedApiName: 'deactivate-fleet-node',
  osdkMetadata: $osdkMetadata,
};
