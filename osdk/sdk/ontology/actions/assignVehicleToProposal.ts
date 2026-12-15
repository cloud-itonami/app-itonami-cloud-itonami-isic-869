import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignVehicleToProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capacityPassengers: {
      displayName: 'CapacityPassengers';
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
    currentStatus: {
      displayName: 'CurrentStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    lastInspectionDate: {
      displayName: 'LastInspectionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    operational: {
      displayName: 'Operational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: true;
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
    vehicleId: {
      displayName: 'VehicleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    vehicleType: {
      displayName: 'VehicleType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Links an available vehicle unit to a transport proposal for dispatch.
   */
  export interface Params {
    readonly capacityPassengers: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentStatus: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastInspectionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly operational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proposalId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vehicleId: ActionParam.PrimitiveType<'string'>;

    readonly vehicleType: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Links an available vehicle unit to a transport proposal for dispatch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignVehicleToProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignVehicleToProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Links an available vehicle unit to a transport proposal for dispatch.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} capacityPassengers
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentStatus
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInspectionDate]
 * @param {ActionParam.PrimitiveType<"boolean">} [operational]
 * @param {ActionParam.PrimitiveType<"string">} [proposalId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vehicleId
 * @param {ActionParam.PrimitiveType<"string">} vehicleType
 */
export interface assignVehicleToProposal extends ActionDefinition<assignVehicleToProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignVehicleToProposal';
    description: 'Links an available vehicle unit to a transport proposal for dispatch.';
    displayName: 'Assign Vehicle to Proposal';
    modifiedEntities: {
      VehicleUnit: {
        created: true;
        modified: false;
      };
    };
    parameters: assignVehicleToProposal.ParamsDefinition;
    rid: 'ri.action.assign-vehicle-to-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-vehicle-to-proposal';

    signatures: assignVehicleToProposal.Signatures;
  };
  apiName: 'assignVehicleToProposal';
  type: 'action';
  unsanitizedApiName: 'assign-vehicle-to-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignVehicleToProposal: assignVehicleToProposal = {
  apiName: 'assignVehicleToProposal',
  type: 'action',
  unsanitizedApiName: 'assign-vehicle-to-proposal',
  osdkMetadata: $osdkMetadata,
};
