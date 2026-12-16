import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objKafunResearchRecord = defineObject({
  apiName: "KafunResearchRecord",
  displayName: "Pollen Eradication Research Record",
  pluralDisplayName: "Pollen Eradication Research Records",
  description: "A research artifact documenting experimental or observational work on sugi/hinoki pollen eradication methods, including DID-derived provenance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    researchTitle: str(),
    pollenSpecies: str(),
    methodology: str(),
    reviewStatus: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKafunCapability = defineObject({
  apiName: "KafunCapability",
  displayName: "Pollen Eradication Capability",
  pluralDisplayName: "Pollen Eradication Capabilitys",
  description: "A capability artifact derived from research, representing a reusable operational ability for pollen eradication.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    capabilityName: str(),
    capabilityTier: str(),
    maturityScore: dbl(),
    lastAssessedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKafunFieldAction = defineObject({
  apiName: "KafunFieldAction",
  displayName: "Pollen Eradication Field Action",
  pluralDisplayName: "Pollen Eradication Field Actions",
  description: "An actionable record representing a deployed field intervention for pollen eradication, linked to capabilities and research.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionDescription: str(),
    deploymentRegion: str(),
    actionStatus: str(),
    deployedAt: ts(),
    outcomeScore: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKafunCoverageReport = defineObject({
  apiName: "KafunCoverageReport",
  displayName: "Pollen Eradication Coverage Report",
  pluralDisplayName: "Pollen Eradication Coverage Reports",
  description: "A coverage report aggregating research, capability, and action records to assess fund-level eradication progress.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportPeriod: str(),
    totalResearchCount: int(),
    totalCapabilityCount: int(),
    totalActionCount: int(),
    coverageRatio: dbl(),
    generatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKafunActorDeclaration = defineObject({
  apiName: "KafunActorDeclaration",
  displayName: "Kafun Actor Declaration",
  pluralDisplayName: "Kafun Actor Declarations",
  description: "An actor declaration artifact (kotodama.jsonld) identifying the responsible party for a set of pollen eradication operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    actorRole: str(),
    declarationUri: str(),
    declaredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkResearchYieldsCapability = defineLink({
  apiName: "researchYieldsCapability",
  one: {
    object: objKafunResearchRecord,
    metadata: {
      apiName: "derivedCapabilities",
      displayName: "derivedCapabilities",
      pluralDisplayName: "derivedCapabilities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKafunCapability,
    metadata: {
      apiName: "sourceResearch",
      displayName: "sourceResearch",
      pluralDisplayName: "sourceResearch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCapabilityEnablesAction = defineLink({
  apiName: "capabilityEnablesAction",
  one: {
    object: objKafunCapability,
    metadata: {
      apiName: "enabledActions",
      displayName: "enabledActions",
      pluralDisplayName: "enabledActions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKafunFieldAction,
    metadata: {
      apiName: "enablingCapability",
      displayName: "enablingCapability",
      pluralDisplayName: "enablingCapability",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActionCoveredByReport = defineLink({
  apiName: "actionCoveredByReport",
  one: {
    object: objKafunFieldAction,
    metadata: {
      apiName: "coveringReports",
      displayName: "coveringReports",
      pluralDisplayName: "coveringReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKafunCoverageReport,
    metadata: {
      apiName: "coveredActions",
      displayName: "coveredActions",
      pluralDisplayName: "coveredActions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorDeclaresResearch = defineLink({
  apiName: "actorDeclaresResearch",
  one: {
    object: objKafunActorDeclaration,
    metadata: {
      apiName: "declaredResearch",
      displayName: "declaredResearch",
      pluralDisplayName: "declaredResearch",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKafunResearchRecord,
    metadata: {
      apiName: "declaringActor",
      displayName: "declaringActor",
      pluralDisplayName: "declaringActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorOverseesCapability = defineLink({
  apiName: "actorOverseesCapability",
  one: {
    object: objKafunActorDeclaration,
    metadata: {
      apiName: "overseenCapabilities",
      displayName: "overseenCapabilities",
      pluralDisplayName: "overseenCapabilities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKafunCapability,
    metadata: {
      apiName: "overseeingActor",
      displayName: "overseeingActor",
      pluralDisplayName: "overseeingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kafunBokumetsuPollenEradicationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kafunBokumetsuPollenEradicationGovernedRecords",
      displayName: "kafunBokumetsuPollenEradicationGovernedRecords",
      pluralDisplayName: "kafunBokumetsuPollenEradicationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKafunResearchRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kafunBokumetsuPollenEradicationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kafunBokumetsuPollenEradicationDomainItems",
      displayName: "kafunBokumetsuPollenEradicationDomainItems",
      pluralDisplayName: "kafunBokumetsuPollenEradicationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKafunResearchRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterKafunResearch = defineCreateObjectAction({
  objectType: objKafunResearchRecord,
  apiName: "register-kafun-research",
  displayName: "Register Pollen Eradication Research",
  description: "Creates a new pollen eradication research record with DID-derived provenance and validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    researchTitle: reqStr(),
    pollenSpecies: reqStr(),
    methodology: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteKafunCapability = defineCreateObjectAction({
  objectType: objKafunCapability,
  apiName: "promote-kafun-capability",
  displayName: "Promote Research to Capability",
  description: "Promotes a validated research record into a reusable operational capability artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    capabilityName: reqStr(),
    capabilityTier: reqStr(),
    maturityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployKafunFieldAction = defineCreateObjectAction({
  objectType: objKafunFieldAction,
  apiName: "deploy-kafun-field-action",
  displayName: "Deploy Field Action",
  description: "Deploys a new field action linked to an available capability for pollen eradication.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionDescription: reqStr(),
    deploymentRegion: reqStr(),
    actionStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateKafunCoverage = defineCreateObjectAction({
  objectType: objKafunCoverageReport,
  apiName: "generate-kafun-coverage",
  displayName: "Generate Coverage Report",
  description: "Generates a coverage report aggregating research, capability, and action records for the current period.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportPeriod: reqStr(),
    totalResearchCount: reqInt(),
    totalCapabilityCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeclareKafunActor = defineCreateObjectAction({
  objectType: objKafunActorDeclaration,
  apiName: "declare-kafun-actor",
  displayName: "Declare Kafun Actor",
  description: "Registers a new actor declaration with kotodama.jsonld provenance for fund operations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    actorRole: reqStr(),
    declarationUri: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
