import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-869 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTransportProposal = defineObject({
  apiName: "TransportProposal",
  displayName: "Transport Proposal",
  pluralDisplayName: "Transport Proposals",
  description: "A non-emergency transport scheduling request submitted by a dispatch-support actor for a patient trip.",
  primaryKeyPropertyApiName: "proposalId",
  titlePropertyApiName: "proposalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proposalId: str(),
    originAddress: str(),
    destinationAddress: str(),
    requestedPickupTime: ts(),
    estimatedDurationMinutes: int(),
    tripType: str(),
    submittedAt: ts(),
    orderId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVehicleUnit = defineObject({
  apiName: "VehicleUnit",
  displayName: "Vehicle Unit",
  pluralDisplayName: "Vehicle Units",
  description: "A non-emergency transport vehicle tracked for availability and assignment.",
  primaryKeyPropertyApiName: "vehicleId",
  titlePropertyApiName: "vehicleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    vehicleId: str(),
    vehicleType: str(),
    currentStatus: str(),
    capacityPassengers: int(),
    lastInspectionDate: ts(),
    operational: bool(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A non-clinical supply coordination order linked to transport logistics.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    itemDescription: str(),
    quantity: int(),
    deliveryAddress: str(),
    orderedAt: ts(),
    fulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStaffShiftProposal = defineObject({
  apiName: "StaffShiftProposal",
  displayName: "Staff Shift Proposal",
  pluralDisplayName: "Staff Shift Proposals",
  description: "A proposed staff shift assignment for transport coordination personnel.",
  primaryKeyPropertyApiName: "shiftId",
  titlePropertyApiName: "shiftId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shiftId: str(),
    staffRole: str(),
    shiftStart: ts(),
    shiftEnd: ts(),
    proposedBy: str(),
    approved: bool(),
    vehicleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An immutable record of a governor decision on a transport proposal or shift.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionOutcome: str(),
    rationale: str(),
    decidedAt: ts(),
    governorActorId: str(),
    escalated: bool(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only audit record capturing state transitions in the coordination pipeline.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    eventType: str(),
    payloadHash: str(),
    recordedAt: ts(),
    actorId: str(),
    immutable: bool(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProposalAssignedVehicle = defineLink({
  apiName: "proposalAssignedVehicle",
  one: {
    object: objTransportProposal,
    metadata: {
      apiName: "assignedVehicles",
      displayName: "assignedVehicles",
      pluralDisplayName: "assignedVehicles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVehicleUnit,
    metadata: {
      apiName: "proposalsAssigned",
      displayName: "proposalsAssigned",
      pluralDisplayName: "proposalsAssigned",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkProposalGovernedDecision = defineLink({
  apiName: "proposalGovernedDecision",
  one: {
    object: objTransportProposal,
    metadata: {
      apiName: "governedDecisions",
      displayName: "governedDecisions",
      pluralDisplayName: "governedDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governingProposal",
      displayName: "governingProposal",
      pluralDisplayName: "governingProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkVehicleAssignedShift = defineLink({
  apiName: "vehicleAssignedShift",
  one: {
    object: objVehicleUnit,
    metadata: {
      apiName: "assignedShifts",
      displayName: "assignedShifts",
      pluralDisplayName: "assignedShifts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStaffShiftProposal,
    metadata: {
      apiName: "vehicleAssignment",
      displayName: "vehicleAssignment",
      pluralDisplayName: "vehicleAssignment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "vehicleId",
});

export const linkSupplyLinkedProposal = defineLink({
  apiName: "supplyLinkedProposal",
  one: {
    object: objSupplyOrder,
    metadata: {
      apiName: "linkedProposals",
      displayName: "linkedProposals",
      pluralDisplayName: "linkedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTransportProposal,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "orderId",
});

export const linkDecisionLedgerEntry = defineLink({
  apiName: "decisionLedgerEntry",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceDecision",
      displayName: "sourceDecision",
      pluralDisplayName: "sourceDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const actionSubmitTransportProposal = defineCreateObjectAction({
  objectType: objTransportProposal,
  apiName: "submit-transport-proposal",
  displayName: "Submit Transport Proposal",
  description: "Creates a new non-emergency transport proposal for governor review.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    originAddress: reqStr(),
    destinationAddress: reqStr(),
    requestedPickupTime: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "approve-governor-decision",
  displayName: "Approve Governor Decision",
  description: "Marks a governor decision as approved and triggers commit to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionOutcome: reqStr(),
    rationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignVehicleToProposal = defineCreateObjectAction({
  objectType: objVehicleUnit,
  apiName: "assign-vehicle-to-proposal",
  displayName: "Assign Vehicle to Proposal",
  description: "Links an available vehicle unit to a transport proposal for dispatch.",
  status: "active",
  parameterConfiguration: {
    vehicleId: reqStr(),
    vehicleType: reqStr(),
    currentStatus: reqStr(),
    capacityPassengers: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeStaffShift = defineCreateObjectAction({
  objectType: objStaffShiftProposal,
  apiName: "propose-staff-shift",
  displayName: "Propose Staff Shift",
  description: "Submits a new staff shift proposal for governor approval.",
  status: "active",
  parameterConfiguration: {
    shiftId: reqStr(),
    staffRole: reqStr(),
    shiftStart: reqTs(),
    shiftEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends a new immutable entry to the audit ledger recording a state transition.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    eventType: reqStr(),
    payloadHash: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
