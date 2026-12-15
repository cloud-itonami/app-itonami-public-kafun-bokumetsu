export const REPO_FULL_NAME = "cloud-itonami/app-itonami-public-kafun-bokumetsu" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-public-kafun-bokumetsu-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kafunbokumetsupolleneradication" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiPublicKafunBokumetsu" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kafun Bokumetsu Pollen Eradication Fund" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking research, capability, and action records in the Sugi/Hinoki pollen eradication fund (kafun-bokumetsu) domain." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kafun-bokumetsu-pollen-eradication-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KafunResearchRecord": "entityId",
  "KafunCapability": "entityId",
  "KafunAction": "entityId",
  "KafunCoverageReport": "entityId",
  "KafunActorDeclaration": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-kafun-research": {
    "objectType": "KafunResearchRecord",
    "primaryKey": "entityId"
  },
  "promote-kafun-capability": {
    "objectType": "KafunCapability",
    "primaryKey": "entityId"
  },
  "authorize-kafun-action": {
    "objectType": "KafunAction",
    "primaryKey": "entityId"
  },
  "generate-kafun-coverage": {
    "objectType": "KafunCoverageReport",
    "primaryKey": "entityId"
  },
  "declare-kafun-actor": {
    "objectType": "KafunActorDeclaration",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
