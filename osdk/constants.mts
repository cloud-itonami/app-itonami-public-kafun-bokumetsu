export const REPO_FULL_NAME = "cloud-itonami/app-itonami-public-kafun-bokumetsu" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-public-kafun-bokumetsu-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kafunbokumetsupolleneradication" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiPublicKafunBokumetsu" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kafun Bokumetsu Pollen Eradication Fund Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for tracking sugi and hinoki pollen eradication research, capability development, and field actions within the Itonami public fund platform." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kafunBokumetsuPollenEradicationToRepositoryAnchor",
    "fromObject": "KafunResearchRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kafunBokumetsuPollenEradicationToCanonicalParent",
    "fromObject": "KafunResearchRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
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
  "KafunFieldAction": "entityId",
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
  "deploy-kafun-field-action": {
    "objectType": "KafunFieldAction",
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
