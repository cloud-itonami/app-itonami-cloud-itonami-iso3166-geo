export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-geo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.geomarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Geo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Georgia Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent public-sector market-entry compliance service in Georgia, covering operator registration, procurement eligibility, local-content rules, and governor-driven compliance phase" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/geo-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OperatorEntity": "entityId",
  "ProcurementRegistryEntry": "registryEntryId",
  "CompliancePhase": "phaseId",
  "LocalContentRule": "ruleId",
  "GovernorAuditLedger": "ledgerEntryId",
  "StatuteReference": "statuteRefId"
} as const;
export const ACTION_BINDINGS = {
  "register-operator-entity": {
    "objectType": "OperatorEntity",
    "primaryKey": "entityId"
  },
  "advance-compliance-phase": {
    "objectType": "CompliancePhase",
    "primaryKey": "phaseId"
  },
  "flag-registry-entry": {
    "objectType": "ProcurementRegistryEntry",
    "primaryKey": "registryEntryId"
  },
  "record-governor-decision": {
    "objectType": "GovernorAuditLedger",
    "primaryKey": "ledgerEntryId"
  },
  "update-local-content-rule": {
    "objectType": "LocalContentRule",
    "primaryKey": "ruleId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
