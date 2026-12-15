import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TransportProposal } from './TransportProposal.js';
import type { StaffShiftProposal } from './StaffShiftProposal.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace VehicleUnit {
  export type PropertyKeys =
    | 'capacityPassengers'
    | 'createdAt'
    | 'currentStatus'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastInspectionDate'
    | 'operational'
    | 'proposalId'
    | 'updatedAt'
    | 'validationDigest'
    | 'vehicleId'
    | 'vehicleType';

  export interface Links {
    readonly assignedShifts: StaffShiftProposal.ObjectSet;
    readonly proposalsAssigned: $SingleLinkAccessor<TransportProposal>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CapacityPassengers'
     */
    readonly capacityPassengers: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentStatus'
     */
    readonly currentStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastInspectionDate'
     */
    readonly lastInspectionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Operational'
     */
    readonly operational: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposalId'
     */
    readonly proposalId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VehicleId'
     */
    readonly vehicleId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'VehicleType'
     */
    readonly vehicleType: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<VehicleUnit, VehicleUnit.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VehicleUnit.Props = keyof VehicleUnit.Props,
  > = $Osdk.Instance<VehicleUnit, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof VehicleUnit.Props = keyof VehicleUnit.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface VehicleUnit extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'VehicleUnit';
  primaryKeyApiName: 'vehicleId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: VehicleUnit.ObjectSet;
    props: VehicleUnit.Props;
    linksType: VehicleUnit.Links;
    strictProps: VehicleUnit.StrictProps;
    requiredProps: 'vehicleId';
    apiName: 'VehicleUnit';
    description: 'A non-emergency transport vehicle tracked for availability and assignment.';
    displayName: 'Vehicle Unit';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      assignedShifts: $ObjectMetadata.Link<StaffShiftProposal, true>;
      proposalsAssigned: $ObjectMetadata.Link<TransportProposal, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'vehicleId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CapacityPassengers'
       */
      capacityPassengers: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentStatus'
       */
      currentStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastInspectionDate'
       */
      lastInspectionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Operational'
       */
      operational: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposalId'
       */
      proposalId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VehicleId'
       */
      vehicleId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VehicleType'
       */
      vehicleType: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.VehicleUnit';
    status: 'ACTIVE';
    titleProperty: 'vehicleId';
    type: 'object';
    visibility: undefined;
  };
}

export const VehicleUnit = {
  type: 'object',
  apiName: 'VehicleUnit',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'vehicleId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.VehicleUnit',
  },
} satisfies VehicleUnit & { internalDoNotUseMetadata: { rid: string } } as VehicleUnit;
