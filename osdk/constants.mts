export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-869" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-869-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.nemttransportcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic869" as const;
export const ONTOLOGY_DISPLAY_NAME = "Non-Emergency Transport Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for non-emergency medical transport (NEMT) dispatch coordination, vehicle availability, supply logistics, and staff shift proposals under ISIC Rev. 4 869 (Other Human Health Ac" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/nemt-transport-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TransportProposal": "proposalId",
  "VehicleUnit": "vehicleId",
  "SupplyOrder": "orderId",
  "StaffShiftProposal": "shiftId",
  "GovernorDecision": "decisionId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "submit-transport-proposal": {
    "objectType": "TransportProposal",
    "primaryKey": "proposalId"
  },
  "approve-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "assign-vehicle-to-proposal": {
    "objectType": "VehicleUnit",
    "primaryKey": "vehicleId"
  },
  "propose-staff-shift": {
    "objectType": "StaffShiftProposal",
    "primaryKey": "shiftId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
