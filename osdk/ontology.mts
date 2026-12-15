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
  description: "Common governed interface for cloud-itonami/app-itonami-public-kafun-bokumetsu under ADR-2608130100 and ADR-0093.",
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

export const objKafunResearchRecord = defineObject({
  apiName: "KafunResearchRecord",
  displayName: "Kafun Research Record",
  pluralDisplayName: "Kafun Research Records",
  description: "A research entry documenting pollen eradication study or experiment within the fund.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    targetPollenType: str(),
    researchPhase: str(),
    fundingAmount: dbl(),
    startDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKafunCapability = defineObject({
  apiName: "KafunCapability",
  displayName: "Kafun Capability",
  pluralDisplayName: "Kafun Capabilitys",
  description: "A capability derived from research that enables pollen eradication actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    capabilityName: str(),
    maturityLevel: int(),
    sourceResearchId: str(),
    deploymentStatus: str(),
    lastVerified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKafunAction = defineObject({
  apiName: "KafunAction",
  displayName: "Kafun Action",
  pluralDisplayName: "Kafun Actions",
  description: "An operational action taken to eradicate pollen based on derived capabilities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionName: str(),
    actionType: str(),
    regionCode: str(),
    costEstimate: dbl(),
    executionDate: ts(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKafunCoverageReport = defineObject({
  apiName: "KafunCoverageReport",
  displayName: "Kafun Coverage Report",
  pluralDisplayName: "Kafun Coverage Reports",
  description: "A coverage report measuring the extent of pollen eradication across regions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportDate: ts(),
    coveragePercent: dbl(),
    regionsCovered: int(),
    regionsTotal: int(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKafunActorDeclaration = defineObject({
  apiName: "KafunActorDeclaration",
  displayName: "Kafun Actor Declaration",
  pluralDisplayName: "Kafun Actor Declarations",
  description: "An actor declaration (kotodama.jsonld) identifying a participant in the pollen eradication fund.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    actorRole: str(),
    declarationDate: ts(),
    didIdentifier: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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
    object: objKafunAction,
    metadata: {
      apiName: "supportingCapability",
      displayName: "supportingCapability",
      pluralDisplayName: "supportingCapability",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActionContributesToCoverage = defineLink({
  apiName: "actionContributesToCoverage",
  one: {
    object: objKafunAction,
    metadata: {
      apiName: "contributingActions",
      displayName: "contributingActions",
      pluralDisplayName: "contributingActions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKafunCoverageReport,
    metadata: {
      apiName: "coverageReport",
      displayName: "coverageReport",
      pluralDisplayName: "coverageReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorDeclaredForResearch = defineLink({
  apiName: "actorDeclaredForResearch",
  one: {
    object: objKafunActorDeclaration,
    metadata: {
      apiName: "declaredResearchRecords",
      displayName: "declaredResearchRecords",
      pluralDisplayName: "declaredResearchRecords",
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

export const linkActorOverseesAction = defineLink({
  apiName: "actorOverseesAction",
  one: {
    object: objKafunActorDeclaration,
    metadata: {
      apiName: "overseenActions",
      displayName: "overseenActions",
      pluralDisplayName: "overseenActions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKafunAction,
    metadata: {
      apiName: "overseeingActor",
      displayName: "overseeingActor",
      pluralDisplayName: "overseeingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterKafunResearch = defineCreateObjectAction({
  objectType: objKafunResearchRecord,
  apiName: "register-kafun-research",
  displayName: "Register Kafun Research",
  description: "Register a new pollen eradication research record into the fund.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    targetPollenType: reqStr(),
    researchPhase: reqStr(),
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
  displayName: "Promote Kafun Capability",
  description: "Promote a capability to a higher maturity level based on research outcomes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    capabilityName: reqStr(),
    maturityLevel: reqInt(),
    sourceResearchId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuthorizeKafunAction = defineCreateObjectAction({
  objectType: objKafunAction,
  apiName: "authorize-kafun-action",
  displayName: "Authorize Kafun Action",
  description: "Authorize and schedule a pollen eradication action based on verified capabilities.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionName: reqStr(),
    actionType: reqStr(),
    regionCode: reqStr(),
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
  displayName: "Generate Kafun Coverage Report",
  description: "Generate a new coverage report aggregating completed eradication actions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportDate: reqTs(),
    coveragePercent: reqDbl(),
    regionsCovered: reqInt(),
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
  description: "Create a new actor declaration for participation in the pollen eradication fund.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    actorRole: reqStr(),
    declarationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
