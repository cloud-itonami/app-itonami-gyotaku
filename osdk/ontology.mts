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

export const objArchiveSession = defineObject({
  apiName: "ArchiveSession",
  displayName: "Archive Session",
  pluralDisplayName: "Archive Sessions",
  description: "A bounded session that governs a batch of crawl operations against a set of URLs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionLabel: str(),
    startedAt: ts(),
    closedAt: ts(),
    isActive: bool(),
    totalCaptures: int(),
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

export const objCrawledUrl = defineObject({
  apiName: "CrawledUrl",
  displayName: "Crawled URL",
  pluralDisplayName: "Crawled URLs",
  description: "A URL entry tracked by the archive, serving as the anchor for all associated captures.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    urlString: str(),
    domainName: str(),
    firstSeenAt: ts(),
    lastSeenAt: ts(),
    crawlCount: int(),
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

export const objGyotakuCapture = defineObject({
  apiName: "GyotakuCapture",
  displayName: "Gyotaku Capture",
  pluralDisplayName: "Gyotaku Captures",
  description: "A single point-in-time snapshot of a crawled URL, forming one frame of the time-series archive.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    capturedAt: ts(),
    contentDigest: str(),
    httpStatusCode: int(),
    responseTimeMs: dbl(),
    isSuccessful: bool(),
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

export const objFleetNode = defineObject({
  apiName: "FleetNode",
  displayName: "Fleet Node",
  pluralDisplayName: "Fleet Nodes",
  description: "A compute node in the etzhayyim fleet responsible for executing crawl and capture operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeHostname: str(),
    regionCode: str(),
    isOperational: bool(),
    lastHeartbeatAt: ts(),
    capacityScore: dbl(),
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

export const objContentChange = defineObject({
  apiName: "ContentChange",
  displayName: "Content Change",
  pluralDisplayName: "Content Changes",
  description: "A detected change in page content between consecutive captures, flagged for significance review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    previousDigest: str(),
    currentDigest: str(),
    detectedAt: ts(),
    isSignificant: bool(),
    changeMagnitude: dbl(),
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

export const objReaderAccess = defineObject({
  apiName: "ReaderAccess",
  displayName: "Reader Access",
  pluralDisplayName: "Reader Accesses",
  description: "An access grant allowing a reader to browse historical captures for a specific URL or session.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    readerId: str(),
    grantedAt: ts(),
    expiresAt: ts(),
    isRevoked: bool(),
    accessLevel: str(),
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

export const linkSessionContainsCapture = defineLink({
  apiName: "sessionContainsCapture",
  one: {
    object: objArchiveSession,
    metadata: {
      apiName: "captures",
      displayName: "captures",
      pluralDisplayName: "captures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGyotakuCapture,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCaptureOfUrl = defineLink({
  apiName: "captureOfUrl",
  one: {
    object: objGyotakuCapture,
    metadata: {
      apiName: "captures",
      displayName: "captures",
      pluralDisplayName: "captures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrawledUrl,
    metadata: {
      apiName: "urlRecord",
      displayName: "urlRecord",
      pluralDisplayName: "urlRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNodeExecutedCapture = defineLink({
  apiName: "nodeExecutedCapture",
  one: {
    object: objFleetNode,
    metadata: {
      apiName: "executedCaptures",
      displayName: "executedCaptures",
      pluralDisplayName: "executedCaptures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGyotakuCapture,
    metadata: {
      apiName: "executingNode",
      displayName: "executingNode",
      pluralDisplayName: "executingNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkUrlHasContentChange = defineLink({
  apiName: "urlHasContentChange",
  one: {
    object: objCrawledUrl,
    metadata: {
      apiName: "contentChanges",
      displayName: "contentChanges",
      pluralDisplayName: "contentChanges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContentChange,
    metadata: {
      apiName: "urlRecord",
      displayName: "urlRecord",
      pluralDisplayName: "urlRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionGrantsReaderAccess = defineLink({
  apiName: "sessionGrantsReaderAccess",
  one: {
    object: objArchiveSession,
    metadata: {
      apiName: "accessGrants",
      displayName: "accessGrants",
      pluralDisplayName: "accessGrants",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReaderAccess,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "gyotakuWebArchiveToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "gyotakuWebArchiveGovernedRecords",
      displayName: "gyotakuWebArchiveGovernedRecords",
      pluralDisplayName: "gyotakuWebArchiveGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArchiveSession,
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
  apiName: "gyotakuWebArchiveToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "gyotakuWebArchiveDomainItems",
      displayName: "gyotakuWebArchiveDomainItems",
      pluralDisplayName: "gyotakuWebArchiveDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArchiveSession,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionInitiateCrawlSession = defineCreateObjectAction({
  objectType: objArchiveSession,
  apiName: "initiate-crawl-session",
  displayName: "Initiate Crawl Session",
  description: "Creates a new archive session and begins crawling the specified set of URLs.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionLabel: reqStr(),
    startedAt: reqTs(),
    closedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMarkCaptureSuccessful = defineCreateObjectAction({
  objectType: objGyotakuCapture,
  apiName: "mark-capture-successful",
  displayName: "Mark Capture Successful",
  description: "Marks a capture as successfully completed and records the content digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    capturedAt: reqTs(),
    contentDigest: reqStr(),
    httpStatusCode: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateFleetNode = defineCreateObjectAction({
  objectType: objFleetNode,
  apiName: "deactivate-fleet-node",
  displayName: "Deactivate Fleet Node",
  description: "Sets a fleet node as non-operational, halting further task assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeHostname: reqStr(),
    regionCode: reqStr(),
    isOperational: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSignificantChange = defineCreateObjectAction({
  objectType: objContentChange,
  apiName: "flag-significant-change",
  displayName: "Flag Significant Change",
  description: "Flags a detected content change as significant for operator review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    previousDigest: reqStr(),
    currentDigest: reqStr(),
    detectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseArchiveSession = defineCreateObjectAction({
  objectType: objArchiveSession,
  apiName: "close-archive-session",
  displayName: "Close Archive Session",
  description: "Closes an active archive session, preventing further captures from being added.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionLabel: reqStr(),
    startedAt: reqTs(),
    closedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGrantReaderAccess = defineCreateObjectAction({
  objectType: objReaderAccess,
  apiName: "grant-reader-access",
  displayName: "Grant Reader Access",
  description: "Creates a new reader access grant for browsing historical captures.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    readerId: reqStr(),
    grantedAt: reqTs(),
    expiresAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
